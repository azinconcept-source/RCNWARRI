import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const MAX_BODY_BYTES = 16 * 1024 * 1024;
const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg', '.avif']);
const MIME_TO_EXT: Record<string, string> = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
};

function readRequestBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function categoryForFolder(relPath: string): string {
  const top = relPath.split('/')[0]?.toLowerCase() || '';
  if (top === 'uploads') return 'Uploaded';
  const sub = relPath.split('/')[1]?.toLowerCase() || '';
  const map: Record<string, string> = {
    hero: 'Hero',
    events: 'Events & Programs',
    about: 'About & Ministry',
    books: 'Books',
    shared: 'Brand & Logos',
    loop: 'Loop & Dial',
    messages: 'Messages',
    home: 'Banners & Home',
    locations: 'Locations & Hubs',
  };
  return map[sub] || 'Project Media';
}

function scanMediaDir(publicDir: string, relDir: string) {
  const fullDir = path.join(publicDir, relDir);
  if (!fs.existsSync(fullDir)) return [];

  const results: Array<{
    id: string;
    name: string;
    url: string;
    category: string;
    alt: string;
    uploadedAt: string;
    source: 'upload' | 'project';
  }> = [];

  const walk = (currentDir: string) => {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTENSIONS.has(ext)) continue;
        const rel = path.relative(publicDir, fullPath).replace(/\\/g, '/');
        const stat = fs.statSync(fullPath);
        const cleanName = entry.name
          .replace(/\.[^.]+$/, '')
          .replace(/^\d+-/, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (m) => m.toUpperCase());
        results.push({
          id: `fs-${rel.replace(/[^a-zA-Z0-9]/g, '-')}`,
          name: cleanName || entry.name,
          url: `/${rel}`,
          category: categoryForFolder(rel),
          alt: cleanName || entry.name,
          uploadedAt: stat.mtime.toISOString().slice(0, 10),
          source: rel.startsWith('uploads/') ? 'upload' : 'project',
        });
      }
    }
  };

  walk(fullDir);
  return results;
}

function rcnCmsDevPlugin(): Plugin {
  return {
    name: 'rcn-cms-dev-api',
    configureServer(server) {
      const publicDir = path.resolve(server.config.root, 'public');
      const cmsDataPath = path.join(publicDir, 'cms-data.json');
      const uploadsDir = path.join(publicDir, 'uploads');

      server.middlewares.use(async (req, res, next) => {
        const rawUrl = req.url || '';
        const pathname = rawUrl.split('?')[0];

        if (pathname === '/api/cms' && req.method === 'GET') {
          try {
            if (!fs.existsSync(cmsDataPath)) {
              sendJson(res, 200, { exists: false, data: null });
              return;
            }
            const raw = fs.readFileSync(cmsDataPath, 'utf8');
            const parsed = JSON.parse(raw);
            sendJson(res, 200, { exists: true, data: parsed });
          } catch (err) {
            sendJson(res, 500, { error: String(err) });
          }
          return;
        }

        if (pathname === '/api/cms' && (req.method === 'PUT' || req.method === 'POST')) {
          try {
            const raw = await readRequestBody(req);
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.sections)) {
              sendJson(res, 400, { error: 'Invalid CMS payload' });
              return;
            }
            fs.mkdirSync(publicDir, { recursive: true });
            const tempPath = `${cmsDataPath}.tmp`;
            fs.writeFileSync(tempPath, JSON.stringify(parsed, null, 2), 'utf8');
            fs.renameSync(tempPath, cmsDataPath);
            sendJson(res, 200, { ok: true, updatedAt: parsed.updatedAt });
          } catch (err) {
            sendJson(res, 500, { error: String(err) });
          }
          return;
        }

        if (pathname === '/api/cms/media' && req.method === 'GET') {
          try {
            const uploaded = scanMediaDir(publicDir, 'uploads').sort((a, b) =>
              b.uploadedAt.localeCompare(a.uploadedAt)
            );
            const builtIn = scanMediaDir(publicDir, 'assets');
            sendJson(res, 200, { items: [...uploaded, ...builtIn] });
          } catch (err) {
            sendJson(res, 500, { error: String(err) });
          }
          return;
        }

        if (pathname === '/api/cms/upload' && req.method === 'POST') {
          try {
            const raw = await readRequestBody(req);
            const body = JSON.parse(raw) as { filename?: string; dataUrl?: string };
            const dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl : '';
            const match = dataUrl.match(
              /^data:(image\/(?:png|jpeg|jpg|webp|gif|svg\+xml));base64,([A-Za-z0-9+/=\s]+)$/i
            );
            if (!match) {
              sendJson(res, 400, { error: 'Unsupported image data URL format' });
              return;
            }
            const mime = match[1].toLowerCase();
            const ext = MIME_TO_EXT[mime];
            if (!ext) {
              sendJson(res, 400, { error: 'Unsupported image MIME type' });
              return;
            }
            const baseRaw = path.basename(body.filename || 'image', path.extname(body.filename || ''));
            const safeBase =
              baseRaw
                .toLowerCase()
                .replace(/[^a-z0-9_-]+/g, '-')
                .replace(/^-+|-+$/g, '')
                .slice(0, 48) || 'image';
            const finalName = `${Date.now()}-${safeBase}${ext}`;
            fs.mkdirSync(uploadsDir, { recursive: true });
            const targetPath = path.resolve(uploadsDir, finalName);
            if (!targetPath.startsWith(uploadsDir + path.sep)) {
              sendJson(res, 400, { error: 'Invalid upload path' });
              return;
            }
            const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');
            fs.writeFileSync(targetPath, buffer);
            sendJson(res, 200, { ok: true, url: `/uploads/${finalName}` });
          } catch (err) {
            sendJson(res, 500, { error: String(err) });
          }
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), rcnCmsDevPlugin()],
  server: {
    port: 5173,
    host: true,
    allowedHosts: ['.trycloudflare.com'],
    watch: {
      ignored: ['**/public/cms-data.json', '**/public/cms-data.json.tmp', '**/public/uploads/**'],
    },
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: ['.trycloudflare.com'],
  },
});
