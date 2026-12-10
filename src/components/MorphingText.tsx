import React, { useEffect, useId, useRef } from 'react';

interface MorphingTextProps {
  /** All possible strings (used to reserve consistent layout space with zero shift). */
  texts: string[];
  /** Currently active text; whenever this changes, a Magic UI blur-threshold morph runs. */
  text: string;
  /** Morph animation duration in milliseconds (default 1150ms). */
  morphDuration?: number;
  className?: string;
}

/**
 * Magic UI–style MorphingText component using an SVG feColorMatrix threshold
 * filter combined with inverse Gaussian blur cross-fading.
 *
 * Synced directly to the `text` prop so every dial rotation triggers a smooth
 * liquid morph transition, then clears the threshold filter at rest so thin
 * serif strokes remain razor-sharp.
 */
export const MorphingText: React.FC<MorphingTextProps> = ({
  texts,
  text,
  morphDuration = 1150,
  className = '',
}) => {
  const rawId = useId();
  const filterId = `mc-morph-threshold-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const text1Ref = useRef<HTMLSpanElement | null>(null);
  const text2Ref = useRef<HTMLSpanElement | null>(null);
  const currentDisplayedRef = useRef<string>(text);
  const rafRef = useRef<number | null>(null);

  // Initialize resting text on mount
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.style.filter = '';
      containerRef.current.classList.remove('is-morphing');
    }
    if (text1Ref.current) {
      text1Ref.current.textContent = text;
      text1Ref.current.style.filter = '';
      text1Ref.current.style.opacity = '0';
    }
    if (text2Ref.current) {
      text2Ref.current.textContent = text;
      text2Ref.current.style.filter = '';
      text2Ref.current.style.opacity = '1';
    }
    currentDisplayedRef.current = text;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Run Magic UI gooey threshold morph whenever `text` changes
  useEffect(() => {
    const fromText = currentDisplayedRef.current;
    if (fromText === text) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const container = containerRef.current;
    const t1 = text1Ref.current;
    const t2 = text2Ref.current;
    if (!container || !t1 || !t2) {
      currentDisplayedRef.current = text;
      return;
    }

    t1.textContent = fromText;
    t2.textContent = text;
    currentDisplayedRef.current = text;

    // Engage Magic UI threshold SVG filter immediately (no 1-frame lag)
    container.style.filter = `url(#${filterId}) blur(0.55px)`;
    container.classList.add('is-morphing');

    const start = performance.now();

    const applyMorph = (fraction: number) => {
      const f = Math.max(fraction, 0.0001);
      const inv = Math.max(1 - fraction, 0.0001);

      t2.style.filter = `blur(${Math.min(8 / f - 8, 100)}px)`;
      t2.style.opacity = `${Math.pow(f, 0.4)}`;

      t1.style.filter = `blur(${Math.min(8 / inv - 8, 100)}px)`;
      t1.style.opacity = `${Math.pow(inv, 0.4)}`;
    };

    applyMorph(0.01);

    const step = (now: number) => {
      const elapsed = now - start;
      const rawFraction = Math.min(elapsed / morphDuration, 1);
      const fraction =
        rawFraction < 0.5
          ? 2 * rawFraction * rawFraction
          : 1 - Math.pow(-2 * rawFraction + 2, 2) / 2;

      if (rawFraction < 1) {
        applyMorph(fraction);
        rafRef.current = requestAnimationFrame(step);
      } else {
        t2.style.filter = '';
        t2.style.opacity = '1';
        t1.style.filter = '';
        t1.style.opacity = '0';
        container.style.filter = '';
        container.classList.remove('is-morphing');
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [text, morphDuration, filterId]);

  const longestText = texts.reduce(
    (longest, candidate) => (candidate.length > longest.length ? candidate : longest),
    text
  );

  return (
    <span
      ref={containerRef}
      className={`morphing-text${className ? ` ${className}` : ''}`}
    >
      {/* Hidden sizer reserves stable width/height across all morph phrases */}
      <span className="morphing-text__sizer" aria-hidden="true">
        {longestText}
      </span>

      <span ref={text1Ref} className="morphing-text__layer" aria-hidden="true" />
      <span ref={text2Ref} className="morphing-text__layer" />

      <svg
        className="morphing-text__filters"
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id={filterId}>
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 255 -125"
            />
          </filter>
        </defs>
      </svg>
    </span>
  );
};
