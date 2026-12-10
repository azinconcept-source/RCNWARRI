import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface TimeMachineItem {
  id: string;
  src: string;
  title: string;
  subtitle?: string;
  alt: string;
}

interface TimeMachineStackProps {
  items: TimeMachineItem[];
  onSelectActive?: (item: TimeMachineItem, index: number) => void;
  className?: string;
}

/**
 * SmoothUI-inspired Time Machine Stack
 * Reproduces the macOS Time Machine 3D receding card stack with:
 * - Perspective depth recession (y offset, scale taper, opacity & blur)
 * - Wheel scroll, drag/swipe, keyboard arrows, and Prev/Next button navigation
 * - Physics-based spring transitions via motion/react
 */
export const TimeMachineStack: React.FC<TimeMachineStackProps> = ({
  items,
  onSelectActive,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const wheelLockRef = useRef(0);
  const total = items.length;

  const stepNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const stepPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 18 && Math.abs(e.deltaX) < 18) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    wheelLockRef.current = now;
    if (e.deltaY > 0 || e.deltaX > 0) {
      stepNext();
    } else {
      stepPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      stepNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      stepPrev();
    }
  };

  const visibleDepth = Math.min(4, total);
  const orderedIndices = Array.from({ length: visibleDepth }, (_, depth) => ({
    depth,
    index: (activeIndex + depth) % total,
  })).reverse();

  const currentItem = items[activeIndex];

  return (
    <div
      className={`tm-stack ${className}`.trim()}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Winepress Time Machine Photo Stack"
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
    >
      <div className="tm-stack__viewport">
        <AnimatePresence initial={false} mode="popLayout">
          {orderedIndices.map(({ depth, index }) => {
            const item = items[index];
            const isFront = depth === 0;

            return (
              <motion.div
                key={item.id}
                className={`tm-stack__card${isFront ? ' is-front' : ''}`}
                style={{
                  zIndex: (visibleDepth - depth) * 10,
                  pointerEvents: isFront ? 'auto' : 'none',
                }}
                initial={{
                  y: -depth * 26 - 24,
                  scale: Math.max(0.76, 1 - depth * 0.065),
                  opacity: 0,
                }}
                animate={{
                  y: -depth * 26,
                  scale: Math.max(0.78, 1 - depth * 0.06),
                  opacity: isFront ? 1 : Math.max(0.32, 0.85 - depth * 0.2),
                  filter: isFront ? 'none' : `brightness(${1 - depth * 0.14}) blur(${depth * 0.8}px)`,
                }}
                exit={{
                  y: 72,
                  scale: 1.06,
                  opacity: 0,
                  transition: { duration: 0.28 },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 28,
                  mass: 0.85,
                }}
                drag={isFront ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) stepNext();
                  else if (info.offset.x > 60) stepPrev();
                }}
                onClick={() => {
                  if (isFront && onSelectActive) {
                    onSelectActive(item, index);
                  }
                }}
              >
                <img src={item.src} alt={item.alt} className="tm-stack__img" draggable={false} />
                {isFront && (
                  <>
                    <div className="tm-stack__scrim" />
                    <div className="tm-stack__caption">
                      <span className="tm-stack__counter">
                        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                      <h4 className="tm-stack__title">{item.title}</h4>
                      {item.subtitle && <span className="tm-stack__sub">{item.subtitle}</span>}
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="tm-stack__controls">
        <button
          type="button"
          className="tm-stack__btn"
          onClick={stepPrev}
          aria-label="Previous photo in stack"
        >
          ← Prev
        </button>

        <div className="tm-stack__dots" role="tablist" aria-label="Select photo">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View ${item.title}`}
              className={`tm-stack__dot${idx === activeIndex ? ' is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        <button
          type="button"
          className="tm-stack__btn"
          onClick={stepNext}
          aria-label="Next photo in stack"
        >
          Next →
        </button>
      </div>

      {currentItem && (
        <p className="tm-stack__hint">
          Scroll, drag, or use arrows to cycle through the Time Machine stack · Click front card to
          expand
        </p>
      )}
    </div>
  );
};

/**
 * Square Countdown Timer Box for "3 Months" (counts 3 -> 2 -> 1 -> 3 continuously)
 */
export const ThreeMonthTimerBox: React.FC = () => {
  const [count, setCount] = useState<number>(3);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCount((prev) => (prev <= 1 ? 3 : prev - 1));
    }, 1350);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="wp-timer-wrap" aria-label="3 Months Intensive Training countdown">
      <div className="wp-timer-square">
        <span className="wp-timer-square__split" aria-hidden="true" />
        <div className="wp-timer-square__digits">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={count}
              className="wp-timer-square__num"
              initial={{ y: -26, opacity: 0, scale: 0.85 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 26, opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            >
              {count}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="wp-timer-square__unit">MONTHS</span>
      </div>
      <div className="wp-stat-cell__label">Intensive Training</div>
    </div>
  );
};
