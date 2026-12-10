import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: '2cc52278d09255890728f2c119234760',
  worker: {
    name: 'rcn-warri',
    compatibilityDate: '2026-12-06',
    workersDev: true,
    assets: {
      notFoundHandling: 'single-page-application',
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
