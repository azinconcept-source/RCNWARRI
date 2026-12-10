import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { PlayTriangleIcon } from './Icons';

export interface VideoModalData {
  title: string;
  subtitle?: string;
  description: string;
  poster: string;
  duration?: string;
}

interface VideoModalProps {
  video: VideoModalData | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [captionsOn, setCaptionsOn] = useState(true);

  useEffect(() => {
    setPlaying(false);
    setProgress(0);
  }, [video]);

  useEffect(() => {
    if (!video || !playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1));
    }, 350);
    return () => window.clearInterval(id);
  }, [video, playing]);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;

  const totalSec = 222;
  const curSec = Math.round((progress / 100) * totalSec);
  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  const modalNode = (
    <div
      className="mc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div className="mc-video-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="mc-video-modal__close"
          aria-label="Close video player"
          onClick={onClose}
        >
          ×
        </button>

        <div className={`mc-video-modal__stage${playing ? ' is-playing' : ''}`}>
          <img src={video.poster} alt={video.title} className="mc-video-modal__poster" />
          <div className="mc-video-modal__overlay">
            {!playing && (
              <button
                type="button"
                className="mc-play-button"
                aria-label="Play video"
                onClick={() => setPlaying(true)}
              >
                <span className="mc-play-button__icon">
                  <PlayTriangleIcon />
                </span>
              </button>
            )}
          </div>
          {playing && captionsOn && (
            <div className="mc-video-modal__captions">{video.description}</div>
          )}
        </div>

        <div className="mc-video-modal__controls">
          <button
            type="button"
            className="mc-video-modal__playbtn"
            onClick={() => setPlaying((v) => !v)}
          >
            {playing ? 'Pause' : 'Play'}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="mc-video-modal__progress"
            aria-label="Seek video"
          />
          <span className="mc-video-modal__time">
            {fmt(curSec)} / {video.duration || '03:42'}
          </span>
          <button
            type="button"
            className="mc-video-modal__playbtn"
            style={{ background: captionsOn ? '#39a1b1' : '#4a5464' }}
            onClick={() => setCaptionsOn((c) => !c)}
          >
            CC {captionsOn ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="mc-video-modal__meta">
          {video.subtitle && <h6>{video.subtitle}</h6>}
          <h3>{video.title}</h3>
          <p>{video.description}</p>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
