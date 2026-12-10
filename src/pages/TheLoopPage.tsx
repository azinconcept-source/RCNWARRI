import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LOOP_STAGES } from '../data/siteData';

export const TheLoopPage: React.FC = () => {
  const [index, setIndex] = useState(0);
  const current = LOOP_STAGES[index];

  const prev = () => setIndex((i) => (i - 1 + LOOP_STAGES.length) % LOOP_STAGES.length);
  const next = () => setIndex((i) => (i + 1) % LOOP_STAGES.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section
      className="loop-experience"
      style={{ backgroundColor: current.color }}
      aria-label="The Transformational Loop"
    >
      {/* Floating 6-Photo Collage */}
      <div className="loop-experience__collage" aria-hidden="true">
        {current.collagePhotos.map((src, i) => (
          <img
            key={`${current.id}-${i}`}
            src={src}
            alt=""
            className={`loop-experience__photo loop-experience__photo--${i + 1}`}
          />
        ))}
      </div>

      <button
        type="button"
        className="loop-experience__arrow loop-experience__arrow--prev"
        aria-label="Previous step"
        onClick={prev}
      >
        ‹
      </button>

      <div className="loop-experience__content">
        <div className="loop-experience__icon">
          <img src={current.icon} alt="" />
        </div>
        <h1>{current.title}</h1>
        <div className="loop-experience__scripture">{current.scripture}</div>
        <p className="loop-experience__desc">{current.description}</p>
        <Link to={current.ctaTo} className="mc-button mc-button--outline-white">
          {current.ctaLabel}
        </Link>

        <div className="loop-experience__dots" role="tablist" aria-label="Loop stages">
          {LOOP_STAGES.map((stage, i) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={stage.title}
              className={`loop-experience__dot${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="loop-experience__arrow loop-experience__arrow--next"
        aria-label="Next step"
        onClick={next}
      >
        ›
      </button>
    </section>
  );
};
