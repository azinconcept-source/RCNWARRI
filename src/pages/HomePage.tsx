import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { useCms } from '../context/CmsContext';
import { CmsTestimony, CmsWebsiteSection, HomepageSectionKey } from '../types/cms';
import { ChristmasModal } from '../components/ChristmasModal';
import ExpandableEventCard from '../components/ExpandableEventCard';
import {
  CarouselBadgeIcon,
  FacebookIcon,
  InstagramIcon,
  PlayTriangleIcon,
  YouTubeIcon,
} from '../components/Icons';
import { MorphingText } from '../components/MorphingText';
import { ScrollReveal } from '../components/ScrollReveal';
import { VideoModal, VideoModalData } from '../components/VideoModal';

const DIAL_TICK_ANGLES = Array.from({ length: 24 }, (_, idx) => idx * 15);
const STACK_SECTION_IDS = new Set<HomepageSectionKey>([
  'giveBanner',
  'upcomingPrograms',
  'booksAvailable',
]);

function createShuffledOrder(length: number, avoidFirst?: number): number[] {
  const safeLen = Math.max(length, 1);
  const order = Array.from({ length: safeLen }, (_, idx) => idx);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (avoidFirst !== undefined && order.length > 1 && order[0] === avoidFirst) {
    const swapIdx = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[swapIdx]] = [order[swapIdx], order[0]];
  }
  return order;
}

export const HomePage: React.FC = () => {
  const { cms } = useCms();

  const heroSlides = useMemo(
    () => cms.carousels.heroSlides.filter((s) => s.visible),
    [cms.carousels.heroSlides]
  );
  const heroBackgrounds = useMemo(
    () => cms.carousels.heroBackgrounds.filter((bg) => bg.visible),
    [cms.carousels.heroBackgrounds]
  );
  const homePrograms = useMemo(
    () => cms.carousels.homePrograms.filter((ev) => ev.visible),
    [cms.carousels.homePrograms]
  );
  const upcomingFeatured = cms.carousels.upcomingFeaturedCard;
  const upcomingPrograms = useMemo(
    () => cms.carousels.upcomingPrograms.filter((p) => p.visible),
    [cms.carousels.upcomingPrograms]
  );
  const availableBooks = useMemo(
    () => cms.carousels.books.filter((b) => b.visible),
    [cms.carousels.books]
  );
  const loopMorphSlides = useMemo(
    () => cms.carousels.loopMorphSlides.filter((s) => s.visible),
    [cms.carousels.loopMorphSlides]
  );
  const loopStages = useMemo(
    () => cms.carousels.loopStages.filter((s) => s.visible),
    [cms.carousels.loopStages]
  );
  const loopMorphHeadings = useMemo(
    () => loopMorphSlides.map((s) => s.heading),
    [loopMorphSlides]
  );
  const publishedTestimonies = useMemo(() => {
    const list = cms.posts.testimonies.filter((t) => t.status === 'published');
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [cms.posts.testimonies]);
  const publishedArticles = useMemo(() => {
    const list = cms.posts.articles.filter((a) => a.status === 'published');
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [cms.posts.articles]);
  const publishedAnnouncements = useMemo(() => {
    const list = cms.announcements.items.filter((a) => a.status === 'published');
    return [...list].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  }, [cms.announcements.items]);
  const visibleSocialPosts = useMemo(
    () => cms.posts.socialPosts.filter((p) => p.visible),
    [cms.posts.socialPosts]
  );

  const shouldReduceMotion = useReducedMotion();
  const progCount = homePrograms.length;

  const [heroIdx, setHeroIdx] = useState(0);
  const [heroBgDeck, setHeroBgDeck] = useState<{ order: number[]; pos: number }>(() => ({
    order: createShuffledOrder(heroBackgrounds.length),
    pos: 0,
  }));

  useEffect(() => {
    setHeroIdx((prev) => (heroSlides.length > 0 ? prev % heroSlides.length : 0));
  }, [heroSlides.length]);

  useEffect(() => {
    setHeroBgDeck({
      order: createShuffledOrder(heroBackgrounds.length),
      pos: 0,
    });
  }, [heroBackgrounds.length]);

  const activeHeroBgIdx =
    heroBackgrounds.length > 0
      ? (heroBgDeck.order[heroBgDeck.pos] ?? 0) % heroBackgrounds.length
      : 0;

  const advanceHeroBg = useCallback(() => {
    if (heroBackgrounds.length <= 1) return;
    setHeroBgDeck((prev) => {
      const nextPos = prev.pos + 1;
      if (nextPos < prev.order.length) {
        return { order: prev.order, pos: nextPos };
      }
      const currentIdx = prev.order[prev.pos];
      return {
        order: createShuffledOrder(heroBackgrounds.length, currentIdx),
        pos: 0,
      };
    });
  }, [heroBackgrounds.length]);

  const [weekendIdx, setWeekendIdx] = useState(0);
  const [bookFeatureNotice, setBookFeatureNotice] = useState<string | null>(null);
  const bookNoticeTimerRef = useRef<number | null>(null);
  const [progStep, setProgStep] = useState(0);
  const [progStageWidth, setProgStageWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? Math.min(window.innerWidth, 1360) : 1200
  );
  const [progDragPx, setProgDragPx] = useState(0);
  const [isProgHovered, setIsProgHovered] = useState(false);
  const [isProgDragging, setIsProgDragging] = useState(false);
  const [isProgModalOpen, setIsProgModalOpen] = useState(false);
  const [loopStep, setLoopStep] = useState(0);
  const [dialDragAngle, setDialDragAngle] = useState(0);
  const [isDialDragging, setIsDialDragging] = useState(false);
  const [isDialHovered, setIsDialHovered] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);
  const [dotLeft, setDotLeft] = useState<number | null>(null);

  const pillarsRef = useRef<HTMLDivElement | null>(null);
  const pillarItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const progStageRef = useRef<HTMLDivElement | null>(null);
  const progDragRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    axis: 'x' | 'y' | null;
    dragPx: number;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    axis: null,
    dragPx: 0,
  });
  const progSuppressClickRef = useRef(false);
  const progWheelLockRef = useRef(0);
  const stackCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stackCardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const expRunwayRef = useRef<HTMLDivElement | null>(null);
  const stackCardFinalRef = useRef<HTMLElement | null>(null);
  const weekendTrackRef = useRef<HTMLDivElement | null>(null);
  const weekendProgressRef = useRef<HTMLSpanElement | null>(null);
  const lastWeekendIdxRef = useRef(0);
  const dialWrapRef = useRef<HTMLDivElement | null>(null);
  const dialDragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    cx: number;
    cy: number;
    lastAngle: number;
    accumulated: number;
    totalTravel: number;
  }>({
    active: false,
    pointerId: -1,
    cx: 0,
    cy: 0,
    lastAngle: 0,
    accumulated: 0,
    totalTravel: 0,
  });
  const dialWheelAccumRef = useRef(0);

  const updateDotPosition = useCallback(() => {
    const activeEl = pillarItemRefs.current[heroIdx];
    const containerEl = pillarsRef.current;
    if (!activeEl || !containerEl) return;
    const containerRect = containerEl.getBoundingClientRect();
    const activeRect = activeEl.getBoundingClientRect();
    setDotLeft(activeRect.left - containerRect.left + activeRect.width / 2);
  }, [heroIdx]);

  useLayoutEffect(() => {
    updateDotPosition();
  }, [updateDotPosition, heroSlides.length]);

  useEffect(() => {
    const containerEl = pillarsRef.current;
    if (!containerEl) return;
    const ro = new ResizeObserver(() => updateDotPosition());
    ro.observe(containerEl);
    window.addEventListener('resize', updateDotPosition);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateDotPosition);
    }
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateDotPosition);
    };
  }, [updateDotPosition]);

  // Auto-advance hero Ken Burns carousel
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const interval = Math.max(2500, cms.carousels.heroIntervalMs || 6500);
    const id = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroSlides.length);
      advanceHeroBg();
    }, interval);
    return () => window.clearInterval(id);
  }, [heroIdx, heroSlides.length, cms.carousels.heroIntervalMs, advanceHeroBg]);

  // Home Prog Section: continuous centre-spotlight carousel with synchronized translate + scale
  useLayoutEffect(() => {
    const el = progStageRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 0) setProgStageWidth(w);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [progCount]);

  const progMetrics = useMemo(() => {
    const w = Math.max(progStageWidth, 320);
    const isMobile = w < 640;
    const isTablet = w >= 640 && w < 992;
    const sideScale = isMobile ? 0.78 : 0.8;
    // Standard 4:5 flyer aspect ratio (width : height = 0.80) so full flyers display cleanly without text box clutter
    const cardW = isMobile
      ? Math.min(252, Math.round(w * 0.64))
      : isTablet
        ? Math.min(324, Math.round(w * 0.44))
        : Math.min(372, Math.round(w * 0.3));
    const cardH = Math.round(cardW * 1.25);
    const gap = isMobile ? 12 : isTablet ? 20 : 28;
    const stepX = cardW * (0.5 + sideScale * 0.5) + gap;
    const farX = stepX + cardW * sideScale + gap;
    return { cardW, cardH, sideScale, farScale: sideScale * 0.86, sideOpacity: 0.74, stepX, farX };
  }, [progStageWidth]);

  const activeProgIdx = progCount > 0 ? ((progStep % progCount) + progCount) % progCount : 0;

  const advanceProg = useCallback(
    (delta: number) => {
      if (progCount <= 1 || delta === 0) return;
      setProgStep((prev) => prev + delta);
    },
    [progCount]
  );

  const selectProgDot = useCallback(
    (targetIdx: number) => {
      if (progCount <= 1) return;
      let diff = targetIdx - activeProgIdx;
      if (diff > progCount / 2) diff -= progCount;
      if (diff < -progCount / 2) diff += progCount;
      if (diff !== 0) {
        setProgStep((prev) => prev + diff);
      }
    },
    [activeProgIdx, progCount]
  );

  useEffect(() => {
    if (
      !cms.carousels.homeProgramsAutoSlide ||
      isProgHovered ||
      isProgDragging ||
      isProgModalOpen ||
      progCount <= 1
    ) {
      return;
    }
    const interval = Math.max(2000, cms.carousels.homeProgramsIntervalMs || 4200);
    const id = window.setInterval(() => {
      setProgStep((prev) => prev + 1);
    }, interval);
    return () => window.clearInterval(id);
  }, [
    cms.carousels.homeProgramsAutoSlide,
    cms.carousels.homeProgramsIntervalMs,
    isProgHovered,
    isProgDragging,
    isProgModalOpen,
    progCount,
  ]);

  const getProgSlotVisual = useCallback(
    (effOffset: number) => {
      const { stepX, farX, sideScale, farScale, sideOpacity } = progMetrics;
      const abs = Math.abs(effOffset);
      const sign = effOffset === 0 ? 0 : effOffset > 0 ? 1 : -1;

      if (abs <= 1) {
        return {
          x: sign * abs * stepX,
          y: abs * 6,
          scale: 1 - abs * (1 - sideScale),
          opacity: 1 - abs * (1 - sideOpacity),
        };
      }

      const t = Math.min(abs - 1, 1);
      return {
        x: sign * (stepX + t * (farX - stepX)),
        y: 6 + t * 8,
        scale: sideScale - t * (sideScale - farScale),
        opacity: Math.max(0, sideOpacity * (1 - t)),
      };
    },
    [progMetrics]
  );

  const handleProgPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (progCount <= 1) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    progDragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      axis: null,
      dragPx: 0,
    };
    progSuppressClickRef.current = false;
  };

  const handleProgPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = progDragRef.current;
    const stage = progStageRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId || !stage) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.axis === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.axis = 'y';
        drag.active = false;
        return;
      }
      drag.axis = 'x';
      progSuppressClickRef.current = true;
      setIsProgDragging(true);
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Ignore pointer capture error on synthetic events
      }
    }

    if (drag.axis === 'x') {
      const limit = progMetrics.stepX * 1.15;
      const clamped = Math.max(-limit, Math.min(limit, dx));
      drag.dragPx = clamped;
      setProgDragPx(clamped);
    }
  };

  const finishProgDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = progDragRef.current;
    const stage = progStageRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;

    if (stage && stage.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }

    if (drag.axis === 'x') {
      const finalDx = drag.dragPx;
      setProgDragPx(0);
      setIsProgDragging(false);
      if (finalDx <= -45) {
        advanceProg(1);
      } else if (finalDx >= 45) {
        advanceProg(-1);
      }
      window.setTimeout(() => {
        progSuppressClickRef.current = false;
      }, 80);
    } else {
      setIsProgDragging(false);
    }
  };

  const handleProgWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (progCount <= 1) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    e.preventDefault();
    const now = Date.now();
    if (now - progWheelLockRef.current < 380) return;
    progWheelLockRef.current = now;
    advanceProg(e.deltaX > 0 ? 1 : -1);
  };

  const handleProgKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (progCount <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      advanceProg(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      advanceProg(-1);
    }
  };

  const handleUnavailableBookAction = useCallback((actionLabel: 'Lend' | 'Borrow') => {
    setBookFeatureNotice(`${actionLabel}: Feature not available yet`);
    if (bookNoticeTimerRef.current !== null) {
      window.clearTimeout(bookNoticeTimerRef.current);
    }
    bookNoticeTimerRef.current = window.setTimeout(() => {
      setBookFeatureNotice(null);
      bookNoticeTimerRef.current = null;
    }, 3600);
  }, []);

  useEffect(() => {
    return () => {
      if (bookNoticeTimerRef.current !== null) {
        window.clearTimeout(bookNoticeTimerRef.current);
      }
    };
  }, []);

  // Scroll-linked stacking depth across sticky cards & horizontal slide scrubbing (Books Available)
  useEffect(() => {
    let rafId: number | null = null;
    const totalSlides = Math.max(availableBooks.length, 1);
    const maxSlideIndex = Math.max(totalSlides - 1, 1);
    const holdStart = 0.06;
    const holdEnd = 0.94;

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

    const updateScrollStack = () => {
      rafId = null;
      const cards = stackCardRefs.current;
      const inners = stackCardInnerRefs.current;
      const runway = expRunwayRef.current;
      const finalCard = stackCardFinalRef.current;
      const track = weekendTrackRef.current;
      const progressEl = weekendProgressRef.current;

      const headerEl = document.getElementById('masthead');
      const headerH = headerEl ? headerEl.offsetHeight : window.innerWidth >= 768 ? 74 : 62;
      const finalDocked = finalCard ? finalCard.getBoundingClientRect().top <= headerH + 6 : false;

      const visibleIndices: number[] = [];
      for (let i = 0; i < cards.length; i += 1) {
        const el = cards[i];
        if (el && el.offsetParent !== null) {
          visibleIndices.push(i);
        }
      }

      for (let vi = 0; vi < visibleIndices.length; vi += 1) {
        const idx = visibleIndices[vi];
        const curr = cards[idx];
        const currInner = inners[idx];
        const nextIdx = visibleIndices[vi + 1];
        const nextEl: HTMLElement | null = nextIdx !== undefined ? cards[nextIdx] : finalCard;
        if (!curr || !currInner) continue;
        if (!nextEl) {
          currInner.style.transform = 'scale(1)';
          currInner.style.filter = 'brightness(1)';
          currInner.style.opacity = '1';
          continue;
        }

        const rCurr = curr.getBoundingClientRect();
        const rNext = nextEl.getBoundingClientRect();
        const overlap = clamp01((rCurr.bottom - rNext.top) / Math.max(rCurr.height, 1));
        const isProgramCard = idx >= 1;
        const scale = 1 - overlap * (isProgramCard ? 0.014 : 0.05);
        const bright = 1 - overlap * (isProgramCard ? 0.14 : 0.24);
        currInner.style.transform = `scale(${scale.toFixed(4)})`;
        currInner.style.filter = `brightness(${bright.toFixed(3)})`;
        currInner.style.opacity = finalDocked ? '0' : '1';
      }

      if (runway && finalCard && track) {
        const runwayRect = runway.getBoundingClientRect();
        const panelHeight = finalCard.offsetHeight || window.innerHeight - headerH;
        const maxScroll = Math.max(runwayRect.height - panelHeight, 1);
        const rawProgress = clamp01((headerH - runwayRect.top) / maxScroll);
        const trackProgress = clamp01((rawProgress - holdStart) / (holdEnd - holdStart));
        const slideFloat = trackProgress * maxSlideIndex;

        track.style.transform = `translate3d(${(-slideFloat * 100).toFixed(3)}%, 0, 0)`;

        if (progressEl) {
          progressEl.style.transform = `scaleX(${trackProgress.toFixed(4)})`;
        }

        const nearestIdx = Math.min(totalSlides - 1, Math.max(0, Math.round(slideFloat)));
        if (nearestIdx !== lastWeekendIdxRef.current) {
          lastWeekendIdxRef.current = nearestIdx;
          setWeekendIdx(nearestIdx);
        }
      }
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollStack);
      }
    };

    updateScrollStack();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [availableBooks.length, upcomingPrograms.length, upcomingFeatured.enabled, cms.sections]);

  const scrollToWeekendSlide = useCallback(
    (targetIdx: number) => {
      const runway = expRunwayRef.current;
      const finalCard = stackCardFinalRef.current;
      if (!runway || !finalCard) {
        setWeekendIdx(targetIdx);
        return;
      }
      const headerEl = document.getElementById('masthead');
      const headerH = headerEl ? headerEl.offsetHeight : window.innerWidth >= 768 ? 74 : 62;
      const panelHeight = finalCard.offsetHeight || window.innerHeight - headerH;
      const maxScroll = Math.max(runway.offsetHeight - panelHeight, 1);
      const holdStart = 0.06;
      const holdEnd = 0.94;
      const clampedIdx = Math.max(0, Math.min(availableBooks.length - 1, targetIdx));
      const ratio = availableBooks.length > 1 ? clampedIdx / (availableBooks.length - 1) : 0;
      const rawProgress = holdStart + ratio * (holdEnd - holdStart);
      const runwayDocTop = runway.getBoundingClientRect().top + window.scrollY;
      const targetScrollY = runwayDocTop - headerH + rawProgress * maxScroll;

      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    },
    [availableBooks.length]
  );

  // Auto-advance Transformational Loop rotary dial
  useEffect(() => {
    if (isDialDragging || isDialHovered || loopStages.length <= 1) return;
    const id = window.setInterval(() => {
      setLoopStep((prev) => prev + 1);
    }, 5500);
    return () => window.clearInterval(id);
  }, [isDialDragging, isDialHovered, loopStep, loopStages.length]);

  const safeLoopStageCount = Math.max(loopStages.length, 1);
  const safeMorphCount = Math.max(loopMorphSlides.length, 1);
  const loopIdx = ((loopStep % safeLoopStageCount) + safeLoopStageCount) % safeLoopStageCount;
  const morphIdx = ((loopStep % safeMorphCount) + safeMorphCount) % safeMorphCount;
  const dialAngle = loopStep * 90 + dialDragAngle;

  const handleSelectLoopDot = (targetIdx: number) => {
    let diff = targetIdx - loopIdx;
    if (diff > safeLoopStageCount / 2) diff -= safeLoopStageCount;
    if (diff < -safeLoopStageCount / 2) diff += safeLoopStageCount;
    if (diff !== 0) {
      setLoopStep((prev) => prev + diff);
    }
  };

  const handleDialPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const el = dialWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const startAngle = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;

    dialDragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      cx,
      cy,
      lastAngle: startAngle,
      accumulated: 0,
      totalTravel: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDialDragging(true);
  };

  const handleDialPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dialDragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;

    const currentAngle = (Math.atan2(e.clientY - state.cy, e.clientX - state.cx) * 180) / Math.PI;
    let delta = currentAngle - state.lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    state.lastAngle = currentAngle;
    state.accumulated += delta;
    state.totalTravel += Math.abs(delta);

    let stepDelta = 0;
    while (state.accumulated >= 55) {
      state.accumulated -= 90;
      stepDelta += 1;
    }
    while (state.accumulated <= -55) {
      state.accumulated += 90;
      stepDelta -= 1;
    }

    if (stepDelta !== 0) {
      setLoopStep((prev) => prev + stepDelta);
    }
    setDialDragAngle(state.accumulated);
  };

  const finishDialDrag = (e: React.PointerEvent<HTMLDivElement>, allowTapAdvance: boolean) => {
    const state = dialDragStateRef.current;
    if (!state.active || state.pointerId !== e.pointerId) return;
    state.active = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasTap = allowTapAdvance && state.totalTravel < 8;
    setIsDialDragging(false);
    setDialDragAngle(0);

    if (wasTap) {
      setLoopStep((prev) => prev + 1);
    }
  };

  const handleDialWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const useHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (!useHorizontal && !e.shiftKey) return;
    e.preventDefault();
    const raw = useHorizontal ? e.deltaX : e.deltaY;
    dialWheelAccumRef.current += raw;
    if (dialWheelAccumRef.current >= 50) {
      dialWheelAccumRef.current = 0;
      setLoopStep((prev) => prev + 1);
    } else if (dialWheelAccumRef.current <= -50) {
      dialWheelAccumRef.current = 0;
      setLoopStep((prev) => prev - 1);
    }
  };

  const handleDialKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setLoopStep((prev) => prev + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setLoopStep((prev) => prev - 1);
    }
  };

  const currentLoop = loopStages[loopIdx];
  const currentMorphSlide = loopMorphSlides[morphIdx];
  const [featuredStory, ...secondaryStories] = publishedTestimonies;

  const openStoryVideo = (story: CmsTestimony) => {
    setActiveVideo({
      title: story.kicker,
      subtitle: `RCN Warri • ${story.congregation}`,
      description: story.fullText,
      poster: story.image,
      duration: story.duration,
    });
  };

  // Group consecutive sticky stack sections so scroll-stacking stays seamless when reordered
  const renderGroups = useMemo(() => {
    const visibleSections = cms.sections.filter((s) => s.visible);
    const groups: Array<
      | { kind: 'single'; section: CmsWebsiteSection }
      | { kind: 'stack'; sections: CmsWebsiteSection[] }
    > = [];

    for (const sec of visibleSections) {
      if (STACK_SECTION_IDS.has(sec.id)) {
        const last = groups[groups.length - 1];
        if (last && last.kind === 'stack') {
          last.sections.push(sec);
        } else {
          groups.push({ kind: 'stack', sections: [sec] });
        }
      } else {
        groups.push({ kind: 'single', section: sec });
      }
    }
    return groups;
  }, [cms.sections]);

  // Reset stack card ref slots on each render pass
  stackCardRefs.current = [];
  stackCardInnerRefs.current = [];

  const renderSingleSection = (section: CmsWebsiteSection) => {
    switch (section.id) {
      case 'hero': {
        if (heroSlides.length === 0) return null;
        return (
          <section
            key={section.id}
            className="block-hero block-hero--cards"
            aria-label={section.heading || 'Welcome to Remnant Christian Network Warri'}
          >
            <div className="hero-slider" aria-hidden="true">
              {heroBackgrounds.map((bg, i) => (
                <div
                  key={bg.id}
                  className={`hero-slider__slide${i === activeHeroBgIdx ? ' is-active' : ''}`}
                >
                  <img
                    src={bg.image}
                    alt={bg.alt}
                    decoding="async"
                    fetchPriority={i === activeHeroBgIdx ? 'high' : 'low'}
                  />
                </div>
              ))}
            </div>

            <div className="block-hero__content">
              <ScrollReveal>
                <h1 className="hero-headline-stage">
                  {heroSlides.map((slide, i) => (
                    <span
                      key={slide.id}
                      className={`hero-headline-stage__text${i === heroIdx ? ' is-active' : ''}`}
                      aria-hidden={i !== heroIdx}
                    >
                      {slide.headline}
                    </span>
                  ))}
                </h1>
              </ScrollReveal>
            </div>

            <div className="hero-pillars-band">
              <h2 className="hero-cards__title hero-pillars-heading">
                <div className="hero-pillars" ref={pillarsRef} role="tablist" aria-label="Hero slides">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      ref={(el) => {
                        pillarItemRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={idx === heroIdx}
                      className={`hero-pillars__item${idx === heroIdx ? ' is-active' : ''}`}
                      onClick={() => {
                        if (idx !== heroIdx) {
                          setHeroIdx(idx);
                          advanceHeroBg();
                        }
                      }}
                    >
                      {slide.pillar}
                    </button>
                  ))}
                  <span
                    className="hero-pillars__dot"
                    aria-hidden="true"
                    style={
                      dotLeft !== null
                        ? { left: `${dotLeft}px`, opacity: 1 }
                        : { left: `${((heroIdx + 0.5) / heroSlides.length) * 100}%`, opacity: 1 }
                    }
                  />
                </div>
              </h2>
            </div>
          </section>
        );
      }

      case 'homePrograms': {
        if (progCount === 0) return null;
        const visibleSlots =
          progCount === 1
            ? [progStep]
            : [progStep - 2, progStep - 1, progStep, progStep + 1, progStep + 2];
        const dragProgress = progMetrics.stepX > 0 ? progDragPx / progMetrics.stepX : 0;
        const slideTransition = isProgDragging
          ? { duration: 0 }
          : shouldReduceMotion
            ? { duration: 0.14 }
            : { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const };

        return (
          <section
            key={section.id}
            id="home-prog-section"
            className="block-horizontal-events home-prog-section"
            aria-label={section.heading || 'Home Prog Section'}
            onMouseEnter={() => setIsProgHovered(true)}
            onMouseLeave={() => setIsProgHovered(false)}
          >
            <div className="block-horizontal-events__container">
              <div className="home-prog-carousel">
                <div
                  ref={progStageRef}
                  className={`home-prog-stage${isProgDragging ? ' is-dragging' : ''}`}
                  style={{ height: `${progMetrics.cardH + 24}px` }}
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Home programs carousel"
                  tabIndex={0}
                  onWheel={handleProgWheel}
                  onKeyDown={handleProgKeyDown}
                  onPointerDown={handleProgPointerDown}
                  onPointerMove={handleProgPointerMove}
                  onPointerUp={finishProgDrag}
                  onPointerCancel={finishProgDrag}
                  onClickCapture={(e) => {
                    if (progSuppressClickRef.current) {
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                >
                  {visibleSlots.map((slotIndex) => {
                    const itemIdx = ((slotIndex % progCount) + progCount) % progCount;
                    const event = homePrograms[itemIdx];
                    const rawOffset = slotIndex - progStep;
                    const effOffset = rawOffset + dragProgress;
                    const absEff = Math.abs(effOffset);
                    const targetVisual = getProgSlotVisual(effOffset);
                    const initialOffset =
                      rawOffset === 0
                        ? 0
                        : Math.sign(rawOffset) * Math.max(Math.abs(rawOffset), 2);
                    const initialVisual = getProgSlotVisual(initialOffset);
                    const isCenter = rawOffset === 0;
                    const isSide = Math.abs(rawOffset) === 1;
                    const zIndex = absEff < 0.45 ? 5 : absEff < 1.35 ? 3 : 1;

                    return (
                      <motion.div
                        key={slotIndex}
                        className={`home-prog-slot${isCenter ? ' is-center' : ''}${isSide ? ' is-side' : ''}`}
                        data-slot-offset={rawOffset}
                        aria-hidden={!isCenter && !isSide}
                        initial={initialVisual}
                        animate={targetVisual}
                        transition={slideTransition}
                        style={{
                          width: `${progMetrics.cardW}px`,
                          height: `${progMetrics.cardH}px`,
                          marginLeft: `${-progMetrics.cardW / 2}px`,
                          zIndex,
                          pointerEvents: isCenter || isSide ? 'auto' : 'none',
                        }}
                      >
                        <ExpandableEventCard
                          imageSrc={event.imageSrc}
                          title={event.title}
                          description={event.description}
                          hidePreviewText
                          onOpenChange={setIsProgModalOpen}
                          cardClassName={
                            isCenter
                              ? 'home-prog-card--center'
                              : 'home-prog-card--preview'
                          }
                          onBeforeOpen={() => {
                            if (rawOffset === -1) {
                              advanceProg(-1);
                              return false;
                            }
                            if (rawOffset === 1) {
                              advanceProg(1);
                              return false;
                            }
                            return rawOffset === 0;
                          }}
                          content={
                            <div className="exp-event-modal__details">
                              <p>{event.summary}</p>
                              {event.details.length > 0 && (
                                <>
                                  <h4>Event Details:</h4>
                                  <ul>
                                    {event.details.map((detail, dIdx) => (
                                      <li key={`${event.id}-d-${dIdx}`}>{detail}</li>
                                    ))}
                                  </ul>
                                </>
                              )}
                              {event.ctaLabel?.trim() && event.ctaTo?.trim() && (
                                <Link to={event.ctaTo} className="exp-event-modal__cta">
                                  {event.ctaLabel}
                                </Link>
                              )}
                            </div>
                          }
                        />
                      </motion.div>
                    );
                  })}
                </div>

                {progCount > 1 && (
                  <div className="home-prog-controls">
                    <button
                      type="button"
                      className="home-prog-nav-btn"
                      aria-label="Previous slide"
                      onClick={() => advanceProg(-1)}
                    >
                      ‹
                    </button>

                    <div className="home-prog-dots" role="tablist" aria-label="Home program slides">
                      {homePrograms.map((event, idx) => (
                        <button
                          key={event.id}
                          type="button"
                          role="tab"
                          aria-selected={idx === activeProgIdx}
                          aria-label={`View ${event.title}`}
                          className={`home-prog-dot${idx === activeProgIdx ? ' is-active' : ''}`}
                          onClick={() => selectProgDot(idx)}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      className="home-prog-nav-btn"
                      aria-label="Next slide"
                      onClick={() => advanceProg(1)}
                    >
                      ›
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      }

      case 'announcements': {
        if (publishedAnnouncements.length === 0) return null;
        return (
          <section
            key={section.id}
            className="cms-home-announcements"
            aria-label={section.heading || 'Latest Announcements'}
          >
            <div className="cms-home-announcements__container">
              <div className="cms-home-announcements__header">
                <div>
                  {section.eyebrow && (
                    <span className="cms-home-announcements__eyebrow">{section.eyebrow}</span>
                  )}
                  <h2 className="cms-home-announcements__title">
                    {section.heading || 'Latest Announcements'}
                  </h2>
                  {section.subheading && (
                    <p className="cms-home-announcements__sub">{section.subheading}</p>
                  )}
                </div>
                {section.ctaLabel && section.ctaTo && (
                  <Link to={section.ctaTo} className="mc-button mc-button--teal">
                    {section.ctaLabel}
                  </Link>
                )}
              </div>

              <div className="cms-home-announcements__grid">
                {publishedAnnouncements.slice(0, 6).map((item) => (
                  <article
                    key={item.id}
                    className={`cms-announcement-card${item.pinned ? ' is-pinned' : ''}`}
                  >
                    <div className="cms-announcement-card__top">
                      <span className="cms-announcement-card__cat">{item.category}</span>
                      {item.pinned && <span className="cms-announcement-card__pin">Pinned</span>}
                    </div>
                    <h3 className="cms-announcement-card__title">{item.title}</h3>
                    {(item.dateLabel || item.location) && (
                      <div className="cms-announcement-card__meta">
                        {[item.dateLabel, item.location].filter(Boolean).join(' • ')}
                      </div>
                    )}
                    <p className="cms-announcement-card__body">{item.summary}</p>
                    {item.ctaLabel?.trim() && item.ctaTo?.trim() && (
                      <Link to={item.ctaTo} className="cms-announcement-card__link">
                        {item.ctaLabel} →
                      </Link>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'transformationalLoop': {
        if (!currentLoop || !currentMorphSlide) return null;
        return (
          <section
            key={section.id}
            className="block-the-loop"
            aria-label={section.heading || 'Transformational Loop'}
          >
            <div className="block-the-loop__container">
              <ScrollReveal className="loop-copy">
                <h2 className="loop-copy__heading">
                  <MorphingText texts={loopMorphHeadings} text={currentMorphSlide.heading} />
                </h2>
                <div className="loop-body-stage">
                  {loopMorphSlides.map((slide, i) => (
                    <p
                      key={slide.id}
                      className={`loop-body-stage__item${i === morphIdx ? ' is-active' : ''}`}
                      aria-hidden={i !== morphIdx}
                    >
                      {slide.body}
                    </p>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal className="loop-wheel-shell">
                <div
                  ref={dialWrapRef}
                  className={`loop-wheel-wrap${isDialDragging ? ' is-dragging' : ''}`}
                  role="region"
                  aria-roledescription="rotary dial"
                  aria-label={`Interactive discipleship dial: ${currentLoop.title}. Drag or use arrow keys to rotate.`}
                  tabIndex={0}
                  onPointerDown={handleDialPointerDown}
                  onPointerMove={handleDialPointerMove}
                  onPointerUp={(e) => finishDialDrag(e, true)}
                  onPointerCancel={(e) => finishDialDrag(e, false)}
                  onMouseEnter={() => setIsDialHovered(true)}
                  onMouseLeave={() => setIsDialHovered(false)}
                  onWheel={handleDialWheel}
                  onKeyDown={handleDialKeyDown}
                >
                  <div
                    className="loop-photo-ring"
                    style={{
                      transform: `rotate(${dialDragAngle * 0.25}deg)`,
                    }}
                  >
                    {loopStages.map((stage, i) => (
                      <div
                        key={stage.id}
                        className={`loop-photo-slide${i === loopIdx ? ' is-active' : ''}`}
                      >
                        <img
                          src={stage.photo}
                          alt={stage.title}
                          style={
                            stage.photoPosition ? { objectPosition: stage.photoPosition } : undefined
                          }
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>

                  <svg
                    className="loop-dial-bezel"
                    viewBox="0 0 200 200"
                    aria-hidden="true"
                    style={{ transform: `translate(-50%, -50%) rotate(${dialAngle}deg)` }}
                  >
                    {DIAL_TICK_ANGLES.map((deg) => (
                      <line
                        key={deg}
                        x1="100"
                        y1={deg % 90 === 0 ? '4' : '7'}
                        x2="100"
                        y2="13"
                        stroke="currentColor"
                        strokeWidth={deg % 90 === 0 ? '1.6' : '0.9'}
                        strokeLinecap="round"
                        transform={`rotate(${deg} 100 100)`}
                      />
                    ))}
                  </svg>

                  <div className="loop-center-disc">
                    <div key={currentLoop.id} className="loop-center-disc__inner">
                      <div className="loop-center-disc__icon">
                        <img src={currentLoop.icon} alt="" draggable={false} />
                      </div>
                      <h2 className="loop-center-disc__title">{currentLoop.title}</h2>
                    </div>
                  </div>

                  <ul
                    className="loop-orbit-dots"
                    aria-label="Transformational Loop stages"
                    style={{ transform: `translate(-50%, -50%) rotate(${dialAngle}deg)` }}
                  >
                    {loopStages.map((stage, idx) => (
                      <li key={stage.id} className={idx === loopIdx ? 'is-active' : undefined}>
                        <button
                          type="button"
                          aria-label={stage.title}
                          aria-pressed={idx === loopIdx}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectLoopDot(idx);
                          }}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </section>
        );
      }

      case 'testimonies': {
        if (!featuredStory) return null;
        const sectionHeading = section.heading || 'Our Testimonies';
        const playLabel = section.secondaryLabel || 'Watch Testimony';
        const moreLabel = section.ctaLabel || 'Watch More Testimonies';
        const moreTo = section.ctaTo || '/testimonies/';

        return (
          <section
            key={section.id}
            className="block-latest-stories"
            aria-label={sectionHeading}
          >
            <div className="block-latest-stories__container">
              <h2 className="block-latest-stories__heading">{sectionHeading}</h2>

              <ul className="stories-grid">
                <li className="story-card story-card--featured">
                  <div
                    className="story-card__thumb"
                    role="button"
                    tabIndex={0}
                    aria-label={`Watch ${featuredStory.kicker}`}
                    onClick={() => openStoryVideo(featuredStory)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openStoryVideo(featuredStory);
                      }
                    }}
                  >
                    <img src={featuredStory.image} alt={featuredStory.kicker} />
                    <span className="mc-play-button">
                      <span className="mc-play-button__icon">
                        <PlayTriangleIcon />
                      </span>
                      <span className="mc-play-button__label">{playLabel}</span>
                    </span>
                  </div>

                  <div className="story-card__content">
                    <h6 className="story-card__kicker">{featuredStory.kicker}</h6>
                    <h5 className="story-card__excerpt">
                      <Link to={`/testimonies/${featuredStory.slug}/`}>{featuredStory.quote}</Link>
                    </h5>
                    <Link
                      to={moreTo}
                      className="mc-button mc-button--outline-white stories-desktop-more"
                    >
                      {moreLabel}
                    </Link>
                  </div>
                </li>

                {secondaryStories.slice(0, 3).map((story) => (
                  <li key={story.id} className="story-card">
                    <div
                      className="story-card__thumb"
                      role="button"
                      tabIndex={0}
                      aria-label={`Watch ${story.kicker}`}
                      onClick={() => openStoryVideo(story)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openStoryVideo(story);
                        }
                      }}
                    >
                      <img src={story.image} alt={story.kicker} />
                      <span className="mc-play-button">
                        <span className="mc-play-button__icon">
                          <PlayTriangleIcon />
                        </span>
                        <span className="mc-play-button__label">{playLabel}</span>
                      </span>
                    </div>
                    <h5 className="story-card__excerpt">
                      <Link to={`/testimonies/${story.slug}/`}>{story.quote}</Link>
                    </h5>
                  </li>
                ))}
              </ul>

              <div className="stories-mobile-more">
                <Link to={moreTo} className="mc-button mc-button--outline-white">
                  {moreLabel}
                </Link>
              </div>
            </div>
          </section>
        );
      }

      case 'postsFeed': {
        if (publishedArticles.length === 0) return null;
        return (
          <section
            key={section.id}
            className="cms-home-posts"
            aria-label={section.heading || 'Latest Posts & Updates'}
          >
            <div className="cms-home-posts__container">
              <div className="cms-home-posts__header">
                <div>
                  {section.eyebrow && (
                    <span className="cms-home-posts__eyebrow">{section.eyebrow}</span>
                  )}
                  <h2 className="cms-home-posts__title">
                    {section.heading || 'Latest Posts & Updates'}
                  </h2>
                  {section.subheading && (
                    <p className="cms-home-posts__sub">{section.subheading}</p>
                  )}
                </div>
                {section.ctaLabel && section.ctaTo && (
                  <Link to={section.ctaTo} className="mc-button mc-button--teal">
                    {section.ctaLabel}
                  </Link>
                )}
              </div>

              <div className="cms-home-posts__grid">
                {publishedArticles.slice(0, 3).map((post) => (
                  <article key={post.id} className="cms-post-card">
                    <Link to={`/posts/${post.slug}/`} className="cms-post-card__media">
                      <img src={post.coverImage} alt={post.title} loading="lazy" />
                      <span className="cms-post-card__cat">{post.category}</span>
                    </Link>
                    <div className="cms-post-card__body">
                      <div className="cms-post-card__meta">
                        {post.publishedAt} • {post.author}
                      </div>
                      <h3 className="cms-post-card__title">
                        <Link to={`/posts/${post.slug}/`}>{post.title}</Link>
                      </h3>
                      <p className="cms-post-card__excerpt">{post.excerpt}</p>
                      <Link to={`/posts/${post.slug}/`} className="cms-post-card__read">
                        Read Article →
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      }

      case 'socialFeed': {
        return (
          <section key={section.id} className="block-ig-feed" aria-label="Follow Us on Instagram">
            <div className="block-ig-feed__container">
              <div className="ig-grid">
                <div className="ig-blurb">
                  <h3>{section.heading || 'Follow Us @rcnwarri'}</h3>
                  <p>{section.subheading || 'Join the adventure, be part of our testimonies!'}</p>
                  <div className="ig-accounts">
                    <a
                      href={cms.settings.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow on Instagram"
                    >
                      <InstagramIcon />
                    </a>
                    <a
                      href={cms.settings.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow on Facebook"
                    >
                      <FacebookIcon />
                    </a>
                    <a
                      href={cms.settings.socialLinks.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Follow on YouTube"
                    >
                      <YouTubeIcon />
                    </a>
                  </div>
                </div>

                {visibleSocialPosts.map((post) => (
                  <a
                    key={post.id}
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`ig-tile ig-tile--${post.area}`}
                    aria-label={post.caption}
                  >
                    <img src={post.image} alt={post.caption} />
                    {post.type === 'carousel' && (
                      <span className="ig-tile__badge" aria-hidden="true">
                        <CarouselBadgeIcon />
                      </span>
                    )}
                    {post.type === 'video' && (
                      <span className="ig-tile__play" aria-hidden="true">
                        <PlayTriangleIcon />
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </section>
        );
      }

      default:
        return null;
    }
  };

  const renderStackGroup = (sections: CmsWebsiteSection[], groupIdx: number) => {
    let refCursor = 0;

    return (
      <div key={`stack-group-${groupIdx}`} className="home-scroll-stack">
        {sections.map((section) => {
          if (section.id === 'giveBanner') {
            const slotIdx = refCursor++;
            return (
              <div
                key={section.id}
                className="stack-card stack-card--1 stack-card--desktop-only"
                ref={(el) => {
                  stackCardRefs.current[slotIdx] = el;
                }}
              >
                <div
                  className="stack-card__inner stack-card__inner--give"
                  ref={(el) => {
                    stackCardInnerRefs.current[slotIdx] = el;
                  }}
                >
                  <figure className="home-banner home-banner--desktop">
                    <Link
                      to={section.ctaTo || '/give/'}
                      aria-label={section.heading || "Partner in God's Gracious Work — Give Now"}
                    >
                      <img
                        src={cms.imageSlots.giveBannerDesktop}
                        alt={section.heading || "Partner in God's Gracious Work — Give Now"}
                        width={1600}
                        height={320}
                      />
                    </Link>
                  </figure>
                </div>
              </div>
            );
          }

          if (section.id === 'upcomingPrograms') {
            const hasFeatured = upcomingFeatured.enabled;
            const featuredSlotIdx = hasFeatured ? refCursor++ : -1;

            return (
              <div key={section.id} id="upcoming-programs" className="upcoming-programs-stack">
                <div className="upcoming-programs-heading">
                  <span className="upcoming-programs-heading__eyebrow">
                    {section.eyebrow || 'RCN Warri'}
                  </span>
                  <h2 className="upcoming-programs-heading__title">
                    {section.heading || 'UPCOMING PROGRAMS'}
                  </h2>
                </div>

                {hasFeatured && (
                  <div
                    className="stack-card stack-card--2"
                    aria-label={`UPCOMING PROGRAMS — ${upcomingFeatured.title}`}
                    ref={(el) => {
                      stackCardRefs.current[featuredSlotIdx] = el;
                    }}
                  >
                    <div
                      className="stack-card__inner stack-card__inner--christmas stack-card__inner--tabbed"
                      ref={(el) => {
                        stackCardInnerRefs.current[featuredSlotIdx] = el;
                      }}
                    >
                      <Link to={upcomingFeatured.to} className="stack-card__tab">
                        <span className="stack-card__tab-left">
                          <span className="stack-card__tab-num">
                            {upcomingFeatured.tabNumber || '01'}
                          </span>
                          <span className="stack-card__tab-title">{upcomingFeatured.title}</span>
                        </span>
                        {upcomingFeatured.tabMeta?.trim() && (
                          <span className="stack-card__tab-meta">{upcomingFeatured.tabMeta}</span>
                        )}
                      </Link>
                      <figure className="home-banner">
                        <Link to={upcomingFeatured.to} aria-label={upcomingFeatured.alt}>
                          <img
                            src={upcomingFeatured.image || cms.imageSlots.featuredProgramBanner}
                            alt={upcomingFeatured.alt}
                            width={1600}
                            height={900}
                          />
                        </Link>
                      </figure>
                    </div>
                  </div>
                )}

                {upcomingPrograms.map((prog, idx) => {
                  const slotIdx = refCursor++;
                  const tabNum = String(idx + (hasFeatured ? 2 : 1)).padStart(2, '0');
                  const ctaText = prog.ctaLabel?.trim() || '';

                  return (
                    <div
                      key={prog.id}
                      className={`stack-card stack-card--${Math.min(idx + 3, 4)}`}
                      aria-label={`UPCOMING PROGRAMS — ${prog.title}`}
                      ref={(el) => {
                        stackCardRefs.current[slotIdx] = el;
                      }}
                    >
                      <div
                        className="stack-card__inner stack-card__inner--program stack-card__inner--tabbed"
                        ref={(el) => {
                          stackCardInnerRefs.current[slotIdx] = el;
                        }}
                      >
                        <Link to={prog.to} className="stack-card__tab">
                          <span className="stack-card__tab-left">
                            <span className="stack-card__tab-num">{tabNum}</span>
                            <span className="stack-card__tab-title">{prog.title}</span>
                          </span>
                          {ctaText && (
                            <span className="stack-card__tab-meta">{ctaText} →</span>
                          )}
                        </Link>
                        <Link to={prog.to} className="upcoming-program-card">
                          <img
                            src={prog.image}
                            alt={prog.alt}
                            className="upcoming-program-card__bg"
                          />
                          <div className="upcoming-program-card__scrim" aria-hidden="true" />
                          <div className="upcoming-program-card__content">
                            <span className="upcoming-program-card__badge">{prog.badge}</span>
                            <h3 className="upcoming-program-card__title">{prog.title}</h3>
                            <p className="upcoming-program-card__subtitle">{prog.subtitle}</p>
                            <p className="upcoming-program-card__meta">{prog.meta}</p>
                            {ctaText && (
                              <span className="mc-button mc-button--outline-white upcoming-program-card__cta">
                                {ctaText}
                              </span>
                            )}
                          </div>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          }

          if (section.id === 'booksAvailable') {
            if (availableBooks.length === 0) return null;
            return (
              <div key={section.id} className="stack-card-runway" ref={expRunwayRef}>
                <section
                  ref={stackCardFinalRef}
                  className="stack-card stack-card--final block-weekend-experience block-books-available"
                  aria-label={section.heading || 'Books Available'}
                >
                  <div className="books-section-subheading">
                    <span className="books-section-subheading__label">
                      {section.heading || 'Books Available'}
                    </span>
                    <span className="books-section-subheading__author">
                      {section.subheading || 'By Evang. Kesiena Esiri · kesienaesiri.org/books'}
                    </span>
                  </div>

                  <div className="weekend-scroll-viewport books-scroll-viewport">
                    <div className="weekend-scroll-track" ref={weekendTrackRef}>
                      {availableBooks.map((book, idx) => (
                        <div key={book.id} className="weekend-scroll-slide books-scroll-slide">
                          <img src={book.image} alt={book.alt} />
                          <div className="weekend-scroll-slide__caption books-scroll-slide__caption">
                            <span className="weekend-scroll-slide__counter">
                              {String(idx + 1).padStart(2, '0')} /{' '}
                              {String(availableBooks.length).padStart(2, '0')}
                            </span>
                            <h3>{book.title}</h3>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="weekend-arrow weekend-arrow--prev"
                      aria-label="Previous book"
                      disabled={weekendIdx === 0}
                      onClick={() => scrollToWeekendSlide(weekendIdx - 1)}
                    />
                    <button
                      type="button"
                      className="weekend-arrow weekend-arrow--next"
                      aria-label="Next book"
                      disabled={weekendIdx >= availableBooks.length - 1}
                      onClick={() => scrollToWeekendSlide(weekendIdx + 1)}
                    />
                  </div>

                  <div className="weekend-info-panel">
                    <div className="weekend-info-panel__inner">
                      {bookFeatureNotice && (
                        <div className="books-feature-toast" role="status" aria-live="polite">
                          {bookFeatureNotice}
                        </div>
                      )}
                      <div className="weekend-info-stage">
                        {availableBooks.map((book, idx) => (
                          <div
                            key={book.id}
                            className={`weekend-info-stage__item${idx === weekendIdx ? ' is-active' : ''}`}
                            aria-hidden={idx !== weekendIdx}
                          >
                            <div className="weekend-info-copy">
                              <h2>{book.title}</h2>
                              <div className="weekend-content__meta">{book.meta}</div>
                              <p className="weekend-content__desc">{book.description}</p>
                            </div>
                            <div className="weekend-info-action books-action-group">
                              <a
                                href={book.buyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mc-button mc-button--teal"
                                tabIndex={idx === weekendIdx ? 0 : -1}
                              >
                                Buy
                              </a>
                              <button
                                type="button"
                                className="mc-button books-secondary-btn"
                                tabIndex={idx === weekendIdx ? 0 : -1}
                                onClick={() => handleUnavailableBookAction('Lend')}
                              >
                                Lend
                              </button>
                              <button
                                type="button"
                                className="mc-button books-secondary-btn"
                                tabIndex={idx === weekendIdx ? 0 : -1}
                                onClick={() => handleUnavailableBookAction('Borrow')}
                              >
                                Borrow
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="weekend-scroll-controls">
                        <div className="weekend-progress-bar" aria-hidden="true">
                          <span className="weekend-progress-bar__fill" ref={weekendProgressRef} />
                        </div>
                        <ul className="weekend-dots" role="tablist" aria-label="Book selector">
                          {availableBooks.map((b, idx) => (
                            <li key={b.id} role="presentation">
                              <button
                                type="button"
                                role="tab"
                                aria-selected={idx === weekendIdx}
                                aria-label={`View ${b.title}`}
                                className={idx === weekendIdx ? 'is-active' : undefined}
                                onClick={() => scrollToWeekendSlide(idx)}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            );
          }

          return null;
        })}
      </div>
    );
  };

  return (
    <>
      <ChristmasModal />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />

      {renderGroups.map((group, idx) =>
        group.kind === 'stack'
          ? renderStackGroup(group.sections, idx)
          : renderSingleSection(group.section)
      )}
    </>
  );
};
