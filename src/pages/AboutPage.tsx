import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ASSETS } from '../data/assets';
import {
  ABOUT_BOTTOM_NAV_ITEMS,
  ABOUT_CONNECT_HUBS,
  ABOUT_CONNECT_INTERESTS,
  ABOUT_HERO,
  ABOUT_REEL_SLIDES,
  AboutSectionId,
  CORE_VALUES,
  CoreValueItem,
  MANDATE_SECTION,
  PASTORAL_TEAM,
  PastoralMember,
  WHO_WE_ARE_PILLARS,
  WhoWeArePillar,
} from '../data/aboutData';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface AboutPageProps {
  initialSection?: AboutSectionId;
}

type DrawerState =
  | { type: 'closed' }
  | { type: 'connect' }
  | { type: 'pastor'; member: PastoralMember }
  | { type: 'pillar'; pillar: WhoWeArePillar }
  | { type: 'value'; item: CoreValueItem };

/* Character-split upward roll hover text matching DontMatter's .hover-anim */
const HoverAnimText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <span className={`hover-anim ${className}`.trim()} aria-label={text}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="dm-word" aria-hidden="true">
          {Array.from(word).map((ch, cIdx) => {
            const ci = charIndex++;
            return (
              <span
                key={`${wIdx}-${cIdx}`}
                className="dm-char"
                data-ch={ch}
                style={{ '--ci': ci } as React.CSSProperties}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

function formatWarriDate(now: Date): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Lagos',
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    }).format(now);
  } catch {
    return now.toDateString();
  }
}

export const AboutPage: React.FC<AboutPageProps> = ({ initialSection = 'about-rcn-warri' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // DOM Refs for GSAP & Scroll Interactions
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroTitleRef = useRef<HTMLDivElement | null>(null);
  const reelSectionRef = useRef<HTMLElement | null>(null);
  const reelRevealRef = useRef<HTMLDivElement | null>(null);
  const mandateSectionRef = useRef<HTMLElement | null>(null);
  const teamSectionRef = useRef<HTMLElement | null>(null);
  const teamListRef = useRef<HTMLDivElement | null>(null);
  const teamDisplayRef = useRef<HTMLDivElement | null>(null);
  const teamImgRef = useRef<HTMLImageElement | null>(null);
  const topStickerRef = useRef<HTMLDivElement | null>(null);
  const servicesSectionRef = useRef<HTMLElement | null>(null);
  const awardsSectionRef = useRef<HTMLElement | null>(null);
  const awardsBoardRef = useRef<HTMLDivElement | null>(null);
  const awardsListRef = useRef<HTMLUListElement | null>(null);
  const awardsMediaRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  // Interactive UI State
  const [dateLabel] = useState(() => formatWarriDate(new Date()));
  const [reelIndex, setReelIndex] = useState(0);
  const [isReelSwiping, setIsReelSwiping] = useState(false);
  const reelSwipeRef = useRef<{ active: boolean; startX: number; lastX: number; pointerId: number }>({
    active: false,
    startX: 0,
    lastX: 0,
    pointerId: -1,
  });
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState<AboutSectionId>(initialSection);
  const [activeServicePillar, setActiveServicePillar] = useState<WhoWeArePillar | null>(null);
  const [forceFullBottomNav, setForceFullBottomNav] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Notification Toast State
  const [notifVisible, setNotifVisible] = useState(false);
  const [notifDismissed, setNotifDismissed] = useState(false);
  const notifDragRef = useRef<{ startX: number; dragging: boolean }>({ startX: 0, dragging: false });
  const [notifOffsetX, setNotifOffsetX] = useState(0);

  // Floating "hi" Orb Widget State
  const [widgetOpen, setWidgetOpen] = useState(false);
  const [prayerNote, setPrayerNote] = useState('');
  const [prayerName, setPrayerName] = useState('');
  const [prayerSent, setPrayerSent] = useState(false);

  // Slide-Up Side Panel Drawer State
  const [drawer, setDrawer] = useState<DrawerState>({ type: 'closed' });
  const [connectName, setConnectName] = useState('');
  const [connectEmail, setConnectEmail] = useState('');
  const [connectPhone, setConnectPhone] = useState('');
  const [connectInterests, setConnectInterests] = useState<string[]>(['Bible Study']);
  const [connectHub, setConnectHub] = useState<string>('The Refinery');
  const [connectMessage, setConnectMessage] = useState('');
  const [connectConsent, setConnectConsent] = useState(true);
  const [connectSubmitted, setConnectSubmitted] = useState(false);

  const isDrawerOpen = drawer.type !== 'closed';
  const activeMember = PASTORAL_TEAM[activeMemberIdx] ?? PASTORAL_TEAM[0];

  /* ---- 1. Body Route Class + Page Title ---- */
  useEffect(() => {
    document.body.classList.add('is-about-route');
    const prevTitle = document.title;
    document.title = 'About RCN Warri | Remnant Christian Network Warri';
    return () => {
      document.body.classList.remove('is-about-route');
      document.title = prevTitle;
    };
  }, []);

  /* ---- 2. Swipable Editorial Reel Auto-Advance Timer ---- */
  const stepReelSlide = useCallback((delta: number) => {
    setReelIndex((prev) => (prev + delta + ABOUT_REEL_SLIDES.length) % ABOUT_REEL_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isReelSwiping) return;
    const id = window.setInterval(() => {
      setReelIndex((prev) => (prev + 1) % ABOUT_REEL_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reelIndex, isReelSwiping]);

  const handleReelPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    reelSwipeRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      pointerId: e.pointerId,
    };
    setIsReelSwiping(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleReelPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = reelSwipeRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;
    st.lastX = e.clientX;
  };

  const finishReelSwipe = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = reelSwipeRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;
    st.active = false;
    setIsReelSwiping(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const dx = st.lastX - st.startX;
    if (dx <= -38) {
      stepReelSlide(1);
    } else if (dx >= 38) {
      stepReelSlide(-1);
    }
  };

  /* ---- 4. Notification Toast Entrance ---- */
  useEffect(() => {
    if (notifDismissed) return;
    const t = window.setTimeout(() => setNotifVisible(true), 280);
    return () => window.clearTimeout(t);
  }, [notifDismissed]);

  /* ---- 5. Escape Key & Scroll Lock for Slide-Up Drawer ---- */
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawer({ type: 'closed' });
        setWidgetOpen(false);
        setMobileNavOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen]);

  /* ---- 6. Deep-Link Section Scroll (initialSection from Route or Hash) ---- */
  const scrollToSection = useCallback((sectionId: AboutSectionId, behavior: ScrollBehavior = 'smooth') => {
    setMobileNavOpen(false);
    setForceFullBottomNav(false);
    if (sectionId === 'about-rcn-warri') {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const offset =
        sectionId === 'our-marching-orders' ||
        sectionId === 'our-culture-system' ||
        sectionId === 'our-vision-mission'
          ? 0
          : 24;
      window.scrollTo({ top: Math.max(0, top - offset), behavior });
    }
  }, []);

  useEffect(() => {
    const hashTarget = location.hash.replace(/^#/, '') as AboutSectionId | '';
    const targetSection: AboutSectionId = hashTarget || initialSection;

    if (targetSection === 'about-rcn-warri' && !hashTarget) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const alignTarget = () => {
      ScrollTrigger.refresh();
      const el = document.getElementById(targetSection);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const offset =
        targetSection === 'our-marching-orders' ||
        targetSection === 'our-culture-system' ||
        targetSection === 'our-vision-mission'
          ? 0
          : 24;
      // Temporarily override html scroll-behavior: smooth for instant reliable landing on deep routes
      const prevScrollBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      window.scrollTo(0, Math.max(0, top - offset));
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
    };

    const t1 = window.setTimeout(alignTarget, 80);
    const t2 = window.setTimeout(alignTarget, 340);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [initialSection, location.hash]);

  /* ---- 7. Custom Difference Cursor (Fine Pointer Desktop Only) ---- */
  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    document.documentElement.classList.add('dm-has-custom-cursor');
    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.16, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.16, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      cursorEl.style.opacity = '1';
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, .hover, .team-item, .service, .awards__item');
      gsap.to(cursorEl, {
        scale: interactive ? 1.75 : 1,
        duration: 0.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      cursorEl.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('dm-has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf(cursorEl);
    };
  }, []);

  /* ---- 8. Hero SplitText + Reel Clip-Path Wipe + Services Parallax & Card Follow ---- */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let splitInstance: SplitText | null = null;

    const ctx = gsap.context(() => {
      // 8A. Hero SplitText masked line reveal
      const heroTitleEl = heroTitleRef.current;
      if (heroTitleEl) {
        if (prefersReduced) {
          heroTitleEl.classList.add('is-split-line-ready');
        } else {
          const minH = heroTitleEl.offsetHeight;
          if (minH > 0) heroTitleEl.style.minHeight = `${minH}px`;
          try {
            splitInstance = new SplitText(heroTitleEl, {
              type: 'lines',
              linesClass: 'line',
              mask: 'lines',
            });
            gsap.set(splitInstance.lines, { yPercent: 100 });
            heroTitleEl.classList.add('is-split-line-ready', 'is-split-line-animating');
            gsap.to(splitInstance.lines, {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out',
              onComplete: () => {
                heroTitleEl.classList.remove('is-split-line-animating');
                heroTitleEl.style.minHeight = '';
              },
            });
          } catch {
            heroTitleEl.classList.add('is-split-line-ready');
          }
        }
      }

      // 8B. Reel horizontal clip-path scrub reveal (reel-reveal-BqyyccJV.js)
      if (reelSectionRef.current && reelRevealRef.current && !prefersReduced) {
        gsap.fromTo(
          reelRevealRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            ease: 'none',
            scrollTrigger: {
              trigger: reelSectionRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 8C. Services background parallax scrub on desktop
      if (servicesSectionRef.current && !prefersReduced && window.innerWidth > 768) {
        const cards = servicesSectionRef.current.querySelectorAll<HTMLElement>('.service');
        cards.forEach((card) => {
          const img = card.querySelector<HTMLElement>('.service-bg-img');
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    }, pageRef);

    // 8D. Services cursor-following .service__card (exact about-Dbprukff.js quickTo math)
    const serviceSection = servicesSectionRef.current;
    const isDesktopHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let removeServiceListeners = () => {};

    if (serviceSection && isDesktopHover) {
      const serviceEls = Array.from(serviceSection.querySelectorAll<HTMLElement>('.service'));
      const tracked = serviceEls
        .map((service) => {
          const card = service.querySelector<HTMLElement>('.service__card');
          if (!card) return null;
          return {
            service,
            card,
            xTo: gsap.quickTo(card, 'left', { duration: 0.6, ease: 'power3.out' }),
            yTo: gsap.quickTo(card, 'top', { duration: 0.6, ease: 'power3.out' }),
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      let lastX: number | null = null;
      let lastY: number | null = null;
      let ticking = false;

      const updateCardPositions = (clientX: number, clientY: number) => {
        tracked.forEach((item) => {
          const rect = item.service.getBoundingClientRect();
          const localX = clientX - rect.left;
          const localY = clientY - rect.top;
          const cardW = item.card.offsetWidth || 280;
          const cardH = item.card.offsetHeight || 280;
          const ratio = Math.max(window.innerWidth / cardW, 1);
          const offsetX = Math.round(localX / ratio);
          item.xTo(localX - offsetX);
          item.yTo(localY - (cardH + 36));
        });
      };

      const onMove = (e: MouseEvent) => {
        lastX = e.clientX;
        lastY = e.clientY;
        updateCardPositions(lastX, lastY);
      };

      const onScroll = () => {
        if (lastX == null || lastY == null || ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          if (lastX != null && lastY != null) updateCardPositions(lastX, lastY);
        });
      };

      const onEnterServices = (e: MouseEvent) => {
        lastX = e.clientX;
        lastY = e.clientY;
        tracked.forEach((item) => {
          const rect = item.service.getBoundingClientRect();
          const cardW = item.card.offsetWidth || 280;
          const cardH = item.card.offsetHeight || 280;
          gsap.set(item.card, {
            left: e.clientX - rect.left - cardW / 2,
            top: e.clientY - rect.top - (cardH + 36),
          });
        });
      };

      window.addEventListener('mousemove', onMove, { passive: true });
      window.addEventListener('scroll', onScroll, { passive: true });
      serviceSection.addEventListener('mouseenter', onEnterServices);

      removeServiceListeners = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('scroll', onScroll);
        serviceSection.removeEventListener('mouseenter', onEnterServices);
      };
    }

    return () => {
      removeServiceListeners();
      splitInstance?.revert();
      ctx.revert();
    };
  }, []);

  /* ---- 9. Our Mandate (.what-we-do) Popping Hover Image-Trail (Direct React + Preload) ---- */
  const mandateIntervalRef = useRef<number | null>(null);
  const mandateImgCursorRef = useRef<number>(0);

  const stopMandateTrail = useCallback(() => {
    if (mandateIntervalRef.current !== null) {
      window.clearInterval(mandateIntervalRef.current);
      mandateIntervalRef.current = null;
    }
  }, []);

  const spawnMandateImage = useCallback((cx: number, cy: number) => {
    const section = mandateSectionRef.current;
    const images = MANDATE_SECTION.hoverMedia;
    if (!section || !images.length) return;

    const img = document.createElement('img');
    img.src = images[mandateImgCursorRef.current % images.length];
    img.alt = '';
    img.className = 'dm-trail-img';
    section.appendChild(img);

    gsap.fromTo(
      img,
      {
        xPercent: -50,
        yPercent: -50,
        x: cx + (Math.random() - 0.5) * 50,
        y: cy + 50,
        rotation: (Math.random() - 0.5) * 10,
        scale: 0.72,
        opacity: 0,
      },
      {
        y: cy,
        rotation: (Math.random() - 0.5) * 10,
        scale: 1,
        opacity: 1,
        ease: 'back.out(3)',
        duration: 0.4,
      }
    );

    gsap.to(img, {
      scale: 0.9,
      opacity: 0,
      delay: 0.55,
      duration: 0.24,
      ease: 'back.in(2)',
      onComplete: () => img.remove(),
    });

    mandateImgCursorRef.current += 1;
  }, []);

  const handleMandateHoverStart = useCallback(
    (e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
      if (window.innerWidth <= 768) return;
      const section = mandateSectionRef.current;
      if (!section) return;
      const tRect = e.currentTarget.getBoundingClientRect();
      const sRect = section.getBoundingClientRect();
      const cx = tRect.left + tRect.width / 2 - sRect.left;
      const cy = tRect.top + tRect.height / 2 - sRect.top;

      stopMandateTrail();
      spawnMandateImage(cx, cy);
      mandateIntervalRef.current = window.setInterval(() => spawnMandateImage(cx, cy), 150);
    },
    [spawnMandateImage, stopMandateTrail]
  );

  useEffect(() => {
    MANDATE_SECTION.hoverMedia.forEach((src) => {
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = src;
    });

    const section = mandateSectionRef.current;
    return () => {
      stopMandateTrail();
      section?.querySelectorAll(':scope > img.dm-trail-img').forEach((el) => {
        gsap.killTweensOf(el);
        el.remove();
      });
    };
  }, [stopMandateTrail]);

  /* ---- 10. Pastoral Team (.team) Sticky Portrait, Calm Slower Hysteresis Queue & Role Sticker ---- */
  useEffect(() => {
    const teamSection = teamSectionRef.current;
    const listEl = teamListRef.current;
    const displayEl = teamDisplayRef.current;
    const imgEl = teamImgRef.current;
    const topSticker = topStickerRef.current;

    if (!teamSection || !listEl || !displayEl || !imgEl) return;

    const items = Array.from(listEl.querySelectorAll<HTMLElement>('.team-item'));
    if (!items.length) return;

    // Preload all pastoral portraits cleanly
    PASTORAL_TEAM.forEach((m) => {
      const pre = new Image();
      pre.decoding = 'async';
      pre.src = m.image;
    });

    let isMobile = window.innerWidth <= 992;
    let currentIdx = -1;
    let targetIdx: number | null = null;
    let queue: number[] = [];
    let stepTimer: number | null = null;
    let lastSwitchAt = 0;
    let engaged = false;
    const STEP_MS = 460;
    const HYSTERESIS = 52;

    const syncStickerOffsets = () => {
      const shift = isMobile ? 16 : 42;
      if (topSticker) gsap.set(topSticker, { xPercent: -shift, force3D: false });
    };

    syncStickerOffsets();
    if (!isMobile) {
      if (topSticker) gsap.set(topSticker, { scale: 0.25, opacity: 0, force3D: false });
      gsap.set(displayEl, { autoAlpha: 0 });
      gsap.set(imgEl, { autoAlpha: 0 });
    } else {
      if (topSticker)
        gsap.set(topSticker, {
          scale: 1,
          opacity: 1,
          rotation: PASTORAL_TEAM[0].topStickerRotation,
          force3D: false,
        });
      gsap.set(displayEl, { autoAlpha: 1 });
      gsap.set(imgEl, { autoAlpha: 1 });
    }

    const animateSticker = (el: HTMLElement | null, rotation: number, delay: number) => {
      if (!el) return;
      gsap.killTweensOf(el);
      gsap.fromTo(
        el,
        { scale: 0.25, opacity: 0, rotation: 0, force3D: false },
        {
          scale: 1,
          opacity: 1,
          rotation,
          duration: 0.68,
          delay,
          ease: 'back.out(1.45)',
          force3D: false,
          overwrite: 'auto',
        }
      );
    };

    const activateMember = (idx: number) => {
      if (currentIdx === idx) return;
      currentIdx = idx;
      setActiveMemberIdx(idx);
      listEl.classList.add('is-active');
      items.forEach((el, i) => el.classList.toggle('active', i === idx));

      const member = PASTORAL_TEAM[idx];
      if (!member) return;

      gsap.to(displayEl, { autoAlpha: 1, duration: 0.68, ease: 'power2.out', overwrite: 'auto' });
      gsap.fromTo(
        imgEl,
        { autoAlpha: 0.2 },
        { autoAlpha: 1, duration: 0.65, ease: 'power2.inOut', overwrite: 'auto' }
      );

      animateSticker(topSticker, member.topStickerRotation, 0.18);
    };

    const clearQueueTimer = () => {
      if (stepTimer !== null) {
        window.clearTimeout(stepTimer);
        stepTimer = null;
      }
    };

    const nextStepToward = (goal: number): number[] => {
      if (goal === currentIdx) return [];
      if (currentIdx < 0) return [goal];
      return [currentIdx + (goal > currentIdx ? 1 : -1)];
    };

    const drainQueue = () => {
      if (stepTimer !== null || queue.length === 0) {
        if (queue.length === 0) targetIdx = null;
        return;
      }
      const elapsed = Date.now() - lastSwitchAt;
      const wait = currentIdx < 0 ? 0 : Math.max(0, STEP_MS - elapsed);
      stepTimer = window.setTimeout(() => {
        stepTimer = null;
        const next = queue.shift();
        if (next !== undefined && next !== currentIdx) {
          activateMember(next);
          lastSwitchAt = Date.now();
        }
        if (targetIdx === currentIdx) targetIdx = null;
        if (targetIdx !== null && targetIdx !== currentIdx) {
          queue = nextStepToward(targetIdx);
          drainQueue();
          return;
        }
        drainQueue();
      }, wait);
    };

    const scheduleMember = (idx: number) => {
      if (idx === currentIdx) {
        targetIdx = null;
        queue = [];
        clearQueueTimer();
        return;
      }
      targetIdx = idx;
      const step = nextStepToward(idx);
      if (!step.length) return;
      if (stepTimer !== null && queue.length === 1 && queue[0] === step[0]) return;
      queue = step;
      clearQueueTimer();
      drainQueue();
    };

    const deactivateAll = () => {
      currentIdx = -1;
      targetIdx = null;
      engaged = false;
      clearQueueTimer();
      queue = [];
      listEl.classList.remove('is-active');
      items.forEach((el) => el.classList.remove('active'));
      if (!isMobile) {
        gsap.to(displayEl, { autoAlpha: 0, duration: 0.45, overwrite: 'auto' });
        gsap.to(imgEl, { autoAlpha: 0, duration: 0.45, overwrite: 'auto' });
        if (topSticker) gsap.to(topSticker, { scale: 0.25, opacity: 0, duration: 0.3, force3D: false, overwrite: 'auto' });
      }
    };

    const evaluateScroll = () => {
      const rect = teamSection.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        if (engaged || !isMobile) deactivateAll();
        return;
      }

      const pivotY = window.innerHeight * (isMobile ? 0.56 : 0.5);
      let closestIdx = 0;
      let closestDist = Infinity;

      items.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - pivotY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      let chosen = closestIdx;
      if (currentIdx >= 0 && closestIdx !== currentIdx) {
        const curRect = items[currentIdx].getBoundingClientRect();
        const curDist = Math.abs(curRect.top + curRect.height / 2 - pivotY);
        if (closestDist >= curDist - HYSTERESIS) {
          chosen = currentIdx;
        }
      }

      if (!engaged) {
        clearQueueTimer();
        targetIdx = null;
        queue = [];
        activateMember(chosen);
        lastSwitchAt = Date.now();
        engaged = true;
        return;
      }

      scheduleMember(chosen);
    };

    let rafPending = false;
    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        evaluateScroll();
      });
    };

    const onResize = () => {
      isMobile = window.innerWidth <= 992;
      syncStickerOffsets();
      evaluateScroll();
    };

    // Desktop hover preview on pastor row
    const hoverHandlers = items.map((el, idx) => {
      const fn = () => {
        if (!isMobile) {
          engaged = true;
          clearQueueTimer();
          activateMember(idx);
          lastSwitchAt = Date.now();
        }
      };
      el.addEventListener('mouseenter', fn);
      return { el, fn };
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    evaluateScroll();

    return () => {
      clearQueueTimer();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      hoverHandlers.forEach(({ el, fn }) => el.removeEventListener('mouseenter', fn));
      gsap.killTweensOf([displayEl, imgEl, topSticker].filter(Boolean));
    };
  }, []);

  /* ---- 11. Core Values (.awards) Masked Hover-Follow Image Reveal (exact tt() in about-Dbprukff.js) ---- */
  useEffect(() => {
    const awardsSection = awardsSectionRef.current;
    const listEl = awardsListRef.current;
    const mediaBox = awardsMediaRef.current;
    const boardEl = awardsBoardRef.current;
    if (!awardsSection || !listEl || !mediaBox || !boardEl) return;

    const rows = Array.from(listEl.querySelectorAll<HTMLElement>('.awards__item'));
    const images = CORE_VALUES.map((v) => v.image);
    if (!rows.length || !images.length) return;

    const isFineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const mobileQuery = window.matchMedia('(max-width: 992px)');

    let mode: 'desktop' | 'mobile' | null = null;
    let lastIdx = -1;
    let yTo: ((v: number) => gsap.core.Tween) | null = null;
    let scrollHandler: (() => void) | null = null;
    let rafFlag = false;
    let rowListeners: Array<{ row: HTMLElement; handler: () => void }> = [];

    const clearMedia = () => {
      Array.from(mediaBox.children).forEach((child) => {
        gsap.killTweensOf(child);
        gsap.killTweensOf(child.children);
        child.remove();
      });
    };

    const showImage = (idx: number) => {
      const src = images[idx % images.length];
      if (!src) return;
      const wrap = document.createElement('div');
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      wrap.appendChild(img);
      mediaBox.appendChild(wrap);
      gsap.to([wrap, img], { y: 0, duration: 0.6, ease: 'expo.inOut' });
      if (mediaBox.children.length > 16) {
        const oldest = mediaBox.children[0];
        gsap.killTweensOf(oldest);
        gsap.killTweensOf(oldest.children);
        oldest.remove();
      }
    };

    const moveY = (y: number, immediate = false) => {
      if (immediate || !yTo) {
        gsap.set(mediaBox, { y });
        return;
      }
      yTo(y);
    };

    const hide = () => {
      mediaBox.classList.remove('on');
      clearMedia();
      lastIdx = -1;
    };

    const onListEnter = () => mediaBox.classList.add('on');
    const onListLeave = () => hide();
    const onListMove = (e: MouseEvent) => {
      moveY(e.clientY - boardEl.getBoundingClientRect().top);
    };

    const unbindDesktop = () => {
      listEl.removeEventListener('mouseenter', onListEnter);
      listEl.removeEventListener('mouseleave', onListLeave);
      listEl.removeEventListener('mousemove', onListMove);
      rowListeners.forEach(({ row, handler }) => row.removeEventListener('mouseenter', handler));
      rowListeners = [];
    };

    const unbindMobile = () => {
      if (scrollHandler) {
        window.removeEventListener('scroll', scrollHandler);
        scrollHandler = null;
      }
    };

    const evalMobile = (immediate = false) => {
      const lRect = listEl.getBoundingClientRect();
      const pivot = window.innerHeight * 0.42;
      if (lRect.bottom < pivot - 40 || lRect.top > pivot + 40) {
        if (mediaBox.classList.contains('on')) hide();
        return;
      }
      let bestIdx = 0;
      let bestDist = Infinity;
      rows.forEach((row, idx) => {
        const r = row.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - pivot);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      const r = rows[bestIdx].getBoundingClientRect();
      const y = r.top + r.height / 2 - boardEl.getBoundingClientRect().top;
      mediaBox.classList.add('on');
      moveY(y, immediate);
      if (lastIdx !== bestIdx) {
        lastIdx = bestIdx;
        showImage(bestIdx);
      }
    };

    const bindDesktop = () => {
      gsap.set(mediaBox, { yPercent: -50, clearProps: 'top' });
      yTo = gsap.quickTo(mediaBox, 'y', { duration: 0.5, ease: 'power4' });
      rowListeners = rows.map((row, idx) => {
        const handler = () => {
          if (lastIdx !== idx) {
            lastIdx = idx;
            showImage(idx);
          }
        };
        row.addEventListener('mouseenter', handler);
        return { row, handler };
      });
      listEl.addEventListener('mouseenter', onListEnter);
      listEl.addEventListener('mouseleave', onListLeave);
      listEl.addEventListener('mousemove', onListMove);
    };

    const bindMobile = () => {
      gsap.set(mediaBox, { yPercent: -50 });
      yTo = gsap.quickTo(mediaBox, 'y', { duration: 0.45, ease: 'power3.out' });
      scrollHandler = () => {
        if (rafFlag) return;
        rafFlag = true;
        requestAnimationFrame(() => {
          rafFlag = false;
          evalMobile(false);
        });
      };
      window.addEventListener('scroll', scrollHandler, { passive: true });
      evalMobile(true);
    };

    const syncMode = () => {
      const nextMode = !isFineHover || mobileQuery.matches ? 'mobile' : 'desktop';
      if (nextMode === mode) {
        if (mode === 'mobile') evalMobile(true);
        return;
      }
      unbindDesktop();
      unbindMobile();
      hide();
      gsap.killTweensOf(mediaBox);
      yTo = null;
      mode = nextMode;
      if (mode === 'mobile') bindMobile();
      else bindDesktop();
    };

    window.addEventListener('resize', syncMode, { passive: true });
    mobileQuery.addEventListener('change', syncMode);
    syncMode();

    return () => {
      window.removeEventListener('resize', syncMode);
      mobileQuery.removeEventListener('change', syncMode);
      unbindDesktop();
      unbindMobile();
      hide();
      gsap.killTweensOf(mediaBox);
    };
  }, []);

  /* ---- 12. Bottom Nav Scroll Progress Fill & Contextual Morphing over .services ---- */
  useEffect(() => {
    let rafId: number | null = null;
    const sectionOrder: AboutSectionId[] = [
      'about-rcn-warri',
      'our-mandate',
      'pastoral-team',
      'our-marching-orders',
      'our-culture-system',
      'our-vision-mission',
      'core-values',
    ];

    const updateProgressAndContext = () => {
      rafId = null;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / docHeight));
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      // Active section tracking
      const midY = window.innerHeight * 0.42;
      let currentSec: AboutSectionId = 'about-rcn-warri';
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY) {
          currentSec = id;
        }
      }
      setActiveSectionId(currentSec);

      // Contextual morphing when inside .services full-bleed immersion band
      const servicesEl = servicesSectionRef.current;
      if (servicesEl) {
        const sRect = servicesEl.getBoundingClientRect();
        const inServices = sRect.top < window.innerHeight * 0.5 && sRect.bottom > window.innerHeight * 0.45;
        if (inServices) {
          let activePillar: WhoWeArePillar | null = null;
          for (const pillar of WHO_WE_ARE_PILLARS) {
            const pEl = document.getElementById(pillar.id);
            if (!pEl) continue;
            const r = pEl.getBoundingClientRect();
            if (r.top <= window.innerHeight * 0.55 && r.bottom >= window.innerHeight * 0.35) {
              activePillar = pillar;
              break;
            }
          }
          setActiveServicePillar(activePillar ?? WHO_WE_ARE_PILLARS[0]);
        } else {
          setActiveServicePillar(null);
          setForceFullBottomNav(false);
        }
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateProgressAndContext);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateProgressAndContext();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  /* ---- Handlers ---- */
  const handleBottomNavClick = (item: { id: AboutSectionId; to: string }) => {
    setMobileNavOpen(false);
    setForceFullBottomNav(false);
    const cleanTarget = item.to.split('#')[0];
    if (location.pathname !== cleanTarget) {
      navigate(item.to, { replace: false });
    }
    scrollToSection(item.id, 'smooth');
  };

  const toggleConnectInterest = (label: string) => {
    setConnectInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectName.trim() || !connectEmail.trim() || !connectConsent) return;
    setConnectSubmitted(true);
  };

  const handlePrayerWidgetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerNote.trim()) return;
    setPrayerSent(true);
  };

  const showContextNav = Boolean(activeServicePillar) && !forceFullBottomNav;
  const currentMobileLabel =
    ABOUT_BOTTOM_NAV_ITEMS.find((item) => item.id === activeSectionId)?.label ?? 'About';

  return (
    <div ref={pageRef} data-page-namespace="about" className="dm-about-root">
      {/* Custom Difference Square Cursor (Desktop Fine Pointer) */}
      <div ref={cursorRef} className="dm-custom-cursor" aria-hidden="true" />

      {/* Top-Right Dismissible Editorial Notification Card (.noti-popup) */}
      {!notifDismissed && (
        <aside
          className={`noti-popup${notifVisible && !isDrawerOpen ? ' is-visible' : ''}`}
          aria-label="RCN Warri Gathering Notice"
          style={notifOffsetX ? { transform: `translateX(${notifOffsetX}px)` } : undefined}
          onPointerDown={(e) => {
            notifDragRef.current = { startX: e.clientX, dragging: true };
          }}
          onPointerMove={(e) => {
            if (!notifDragRef.current.dragging) return;
            const dx = Math.max(0, e.clientX - notifDragRef.current.startX);
            setNotifOffsetX(dx);
          }}
          onPointerUp={() => {
            if (!notifDragRef.current.dragging) return;
            notifDragRef.current.dragging = false;
            if (notifOffsetX > 90) {
              setNotifDismissed(true);
            } else {
              setNotifOffsetX(0);
            }
          }}
        >
          <div className="noti-popup__content">
            <Link to="/visit/#the-refinery" className="noti-popup__img">
              <img src={ASSETS.about.whoWeAreHero} alt="The Refinery, RCN Warri" loading="eager" />
            </Link>
            <div className="noti-popup__text">
              <Link to="/visit/#the-refinery">
                Worship With Us at The Refinery, Okpaka Junction, Warri
              </Link>
              <Link to="/visit/#the-refinery" className="noti-popup__link">
                <HoverAnimText text="(PLAN A VISIT)" />
              </Link>
            </div>
            <button
              type="button"
              className="noti-popup__close"
              aria-label="Dismiss notification"
              onClick={() => setNotifDismissed(true)}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path
                  d="M2.046 8.5L1.5 7.954 4.463 4.991 1.5 2.046 2.046 1.5 5.009 4.463 7.954 1.5 8.5 2.046 5.537 4.991 8.5 7.954 7.954 8.5 5.009 5.537 2.046 8.5Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          </div>
        </aside>
      )}

      {/* ====================================================================
          SECTION 1: .hero.about_us — About RCN Warri
          ==================================================================== */}
      <section id="about-rcn-warri" className="hero about_us" aria-label="About RCN Warri">
        <div className="dm-container">
          <div className="hero__wrap">
            <h1 className="about-main-heading">Remnant Christian Network</h1>
            <div ref={heroTitleRef} className="hero__wrap-title m-title split-line">
              <p>{ABOUT_HERO.leadStatement}</p>
            </div>
            <div className="html-content hero__wrap-subtitle">
              {ABOUT_HERO.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: .reel — Swipable Scroll-Scrubbed Clip-Path Showcase
          ==================================================================== */}
      <section ref={reelSectionRef} className="reel" aria-label="RCN Warri Fellowship Showcase">
        <div className="dm-container">
          <div className="reel__wrap">
            <div
              ref={reelRevealRef}
              className={`reel__reveal${isReelSwiping ? ' is-swiping' : ''}`}
              role="region"
              aria-roledescription="carousel"
              aria-label="Swipable fellowship gallery"
              onPointerDown={handleReelPointerDown}
              onPointerMove={handleReelPointerMove}
              onPointerUp={finishReelSwipe}
              onPointerCancel={finishReelSwipe}
            >
              {ABOUT_REEL_SLIDES.map((slide, idx) => (
                <div
                  key={slide.src}
                  className={`reel__slide${idx === reelIndex ? ' is-active' : ''}`}
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                  />
                </div>
              ))}
              <div className="reel__caption">{ABOUT_REEL_SLIDES[reelIndex].caption}</div>

              <div className="reel__controls">
                <button
                  type="button"
                  className="reel__nav-btn"
                  aria-label="Previous gallery image"
                  onClick={() => stepReelSlide(-1)}
                >
                  ‹
                </button>
                <div className="reel__dots" role="tablist" aria-label="Gallery slides">
                  {ABOUT_REEL_SLIDES.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      role="tab"
                      aria-selected={idx === reelIndex}
                      aria-label={`View image ${idx + 1}`}
                      className={`reel__dot${idx === reelIndex ? ' is-active' : ''}`}
                      onClick={() => setReelIndex(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="reel__nav-btn"
                  aria-label="Next gallery image"
                  onClick={() => stepReelSlide(1)}
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: .what-we-do.mwg_effect036 — Our Mandate (Hover Image Trail)
          ==================================================================== */}
      <section
        ref={mandateSectionRef}
        id="our-mandate"
        className="what-we-do mwg_effect036"
        aria-label="Our Mandate"
      >
        <p className="whero">{MANDATE_SECTION.label}</p>
        <p className="sentence">
          We raise{' '}
          <span
            className="hover"
            role="button"
            tabIndex={0}
            onMouseEnter={handleMandateHoverStart}
            onMouseLeave={stopMandateTrail}
            onFocus={handleMandateHoverStart}
            onBlur={stopMandateTrail}
            onClick={() => scrollToSection('pastoral-team')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                scrollToSection('pastoral-team');
              }
            }}
          >
            sons of order
          </span>{' '}
          — intercessors, prophets, evangelists and teachers who watch,{' '}
          <span
            className="hover"
            role="button"
            tabIndex={0}
            onMouseEnter={handleMandateHoverStart}
            onMouseLeave={stopMandateTrail}
            onFocus={handleMandateHoverStart}
            onBlur={stopMandateTrail}
            onClick={() => scrollToSection('our-culture-system')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                scrollToSection('our-culture-system');
              }
            }}
          >
            pray
          </span>{' '}
          and spread the{' '}
          <span
            className="hover"
            role="button"
            tabIndex={0}
            onMouseEnter={handleMandateHoverStart}
            onMouseLeave={stopMandateTrail}
            onFocus={handleMandateHoverStart}
            onBlur={stopMandateTrail}
            onClick={() => scrollToSection('our-marching-orders')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                scrollToSection('our-marching-orders');
              }
            }}
          >
            gospel
          </span>{' '}
          in godly character and supernatural power.
        </p>

        <div className="medias" aria-hidden="true">
          {MANDATE_SECTION.hoverMedia.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: .team — Pastoral Team (Sticky Portrait + Pop-in Stickers)
          ==================================================================== */}
      <section ref={teamSectionRef} id="pastoral-team" className="team" aria-label="Pastoral Team">
        <div className="dm-container">
          <div className="team__wrap">
            <div className="team__wrap-members">
              {/* Left Sticky Portrait Display */}
              <div className="team-display-stage">
                <div ref={teamDisplayRef} id="team-display" className="team-display">
                  <div ref={topStickerRef} className="sticker sticker--top-left" aria-hidden="true">
                    <span className="sticker__main">{activeMember.topStickerLabel}</span>
                    <span className="sticker__sub">{activeMember.topStickerSub}</span>
                  </div>

                  <img
                    ref={teamImgRef}
                    id="team-img"
                    src={activeMember.image}
                    alt={activeMember.name}
                    style={{ objectPosition: activeMember.objectPosition }}
                  />
                </div>
              </div>

              {/* Right Scroll-Activated Pastoral Roster */}
              <div className="main-container">
                <div ref={teamListRef} id="team-list" className="team-list">
                  <h2 className="xs-text">Pastoral Team · Psalm 104:4</h2>

                  {PASTORAL_TEAM.map((member) => (
                    <div
                      key={member.id}
                      className="team-item"
                      role="button"
                      tabIndex={0}
                      onClick={() => setDrawer({ type: 'pastor', member })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setDrawer({ type: 'pastor', member });
                        }
                      }}
                    >
                      <span className="member-name m-title">
                        <HoverAnimText text={member.name} />
                      </span>
                      <span className="member-role s-title">{member.role}</span>
                      <span className="member-hint">View Profile &amp; Bio →</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: .services — Full-Bleed Sticky-Title Parallax Panels
          (Our Marching Orders, Our Culture & System, Our Vision & Mission, Gatherings)
          ==================================================================== */}
      <section ref={servicesSectionRef} className="services" aria-label="Who We Are Pillars">
        {WHO_WE_ARE_PILLARS.map((pillar) => (
          <article
            key={pillar.id}
            id={pillar.id}
            role="button"
            tabIndex={0}
            className="service"
            aria-label={`Read details for ${pillar.title}`}
            onClick={() => setDrawer({ type: 'pillar', pillar })}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setDrawer({ type: 'pillar', pillar });
              }
            }}
          >
            <img
              src={pillar.bgImage}
              alt={pillar.title}
              className="service-bg-img"
              style={pillar.bgPosition ? { objectPosition: pillar.bgPosition } : undefined}
              loading="lazy"
            />

            {/* Cursor-Following Preview Card (Desktop) */}
            <div className="service__card" aria-hidden="true">
              <img src={pillar.previewImage} alt="" loading="lazy" />
              <span className="span-content">{pillar.cardCaption}</span>
            </div>

            {/* Clipped Fixed Bottom-Left Editorial Title & Verbatim Highlights */}
            <div className="service__contnet">
              <span className="s-text">{pillar.kicker}</span>
              <h3>{pillar.title}</h3>
              <div className="html-content">
                <p>{pillar.shortLead}</p>
                <ul className="service__highlights">
                  {pillar.inlineHighlights.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
                <span className="service__read-cue">Click to read full teaching →</span>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* ====================================================================
          SECTION 6: .awards — Core Values (2-Col Board + Masked Hover Preview)
          ==================================================================== */}
      <section ref={awardsSectionRef} id="core-values" className="awards" aria-label="Core Values">
        <div className="dm-container">
          <div className="awards__head">
            <p className="awards__label">Core Values</p>
            <h2 className="awards__title">
              Built on the ancient path. Anchored in apostolic conviction.
            </h2>
          </div>

          <div ref={awardsBoardRef} className="awards__board">
            <ul ref={awardsListRef} className="awards__list">
              {CORE_VALUES.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="awards__item"
                    onClick={() => setDrawer({ type: 'value', item })}
                  >
                    <span className="awards__year">{item.index}</span>
                    <div className="awards__details">
                      <span className="awards__name">{item.name}</span>
                      <span className="awards__client">{item.pillar}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>

            <div className="medias" aria-hidden="true">
              {CORE_VALUES.map((item) => (
                <img key={item.id} src={item.image} alt="" loading="lazy" />
              ))}
            </div>

            <div ref={awardsMediaRef} className="awards__media-container" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ====================================================================
          FLOATING BOTTOM SECTION NAVIGATION PILL (.dm-bottom-nav)
          ==================================================================== */}
      <div
        className={`dm-bottom-nav${mobileNavOpen ? ' is-mobile-open' : ''}`}
        aria-label="About Page Sections"
      >
        <div
          className="dm-bottom-nav__container"
          data-active-nav={showContextNav ? 'context' : 'main'}
        >
          <div ref={progressFillRef} className="dm-bottom-nav__progress" aria-hidden="true" />

          {/* Desktop Bar (Morphs cleanly between 7 Section Links and Contextual Service Title) */}
          <div className="dm-bottom-nav__inner dm-bottom-nav__desktop">
            {showContextNav && activeServicePillar ? (
              <div className="dm-bottom-nav__context">
                <button
                  type="button"
                  className="dm-bottom-nav__toggle"
                  aria-label="Show all About page sections"
                  onClick={() => setForceFullBottomNav(true)}
                >
                  <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                    <path d="M1 1.5H17M1 7H17M1 12.5H17" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <span className="dm-bottom-nav__context-title">{activeServicePillar.navTitle}</span>
                <button
                  type="button"
                  className="dm-bottom-nav__context-action"
                  onClick={() => setDrawer({ type: 'pillar', pillar: activeServicePillar })}
                >
                  Read Details
                </button>
              </div>
            ) : (
              <nav className="dm-bottom-nav__links" aria-label="Who We Are Sections">
                {ABOUT_BOTTOM_NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`dm-bottom-nav__link${activeSectionId === item.id ? ' is-active' : ''}`}
                    onClick={() => handleBottomNavClick(item)}
                  >
                    <HoverAnimText text={item.label} />
                  </button>
                ))}
              </nav>
            )}
          </div>

          {/* Mobile Compact Section Switcher (positioned safely above RCN mobile dock) */}
          <div className="dm-bottom-nav__mobile-bar">
            <button
              type="button"
              className="dm-bottom-nav__toggle"
              aria-label={mobileNavOpen ? 'Close section menu' : 'Open section menu'}
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              {mobileNavOpen ? (
                <span style={{ fontSize: 15 }}>×</span>
              ) : (
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                  <path d="M1 1.5H17M1 7H17M1 12.5H17" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              )}
            </button>
            <span style={{ fontSize: 14, color: '#FAF9F6' }}>
              {activeServicePillar ? activeServicePillar.navTitle : currentMobileLabel}
            </span>
            <button
              type="button"
              style={{ fontSize: 13, color: 'rgba(250,249,246,0.82)', textDecoration: 'underline' }}
              onClick={() => {
                setConnectSubmitted(false);
                setDrawer({ type: 'connect' });
              }}
            >
              Join
            </button>
          </div>

          {mobileNavOpen && (
            <div className="dm-bottom-nav__mobile-menu">
              {ABOUT_BOTTOM_NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleBottomNavClick(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ====================================================================
          FLOATING "hi" LIQUID ORB WIDGET (.widget-wrapper)
          ==================================================================== */}
      <div className={`widget-wrapper${widgetOpen ? ' is-open' : ''}`}>
        <button
          type="button"
          className="widget-trigger"
          aria-label="Open RCN Warri quick panel"
          aria-expanded={widgetOpen}
          onClick={() => setWidgetOpen(true)}
        >
          <span className="widget-orb" aria-hidden="true">
            <span className="widget-orb__glow" />
            <span className="widget-orb__core">
              <span className="widget-orb__swirl widget-orb__swirl--a" />
              <span className="widget-orb__swirl widget-orb__swirl--b" />
              <span className="widget-orb__frost" />
              <span className="widget-orb__light" />
            </span>
            <span className="widget-orb__word">
              <span className="widget-orb-message__text">hi</span>
            </span>
          </span>
        </button>

        <div className="widget-panel" role="dialog" aria-label="RCN Warri Quick Hub">
          <div className="widget-header">
            <div className="window-controls">
              <button
                type="button"
                className="control red"
                aria-label="Close quick panel"
                onClick={() => setWidgetOpen(false)}
              />
              <span className="control yellow" aria-hidden="true" />
              <span className="control green" aria-hidden="true" />
            </div>
            <span style={{ fontSize: 12, color: '#86868b', textTransform: 'uppercase' }}>
              RCN Warri
            </span>
          </div>

          <div className="widget-greeting">
            <p className="greeting-text">Grace &amp; peace from Warri.</p>
            <p className="current-date">{dateLabel}</p>
          </div>

          <div className="widget-content">
            <div className="two-col">
              <Link
                to="/messages/"
                className="card playlist-card"
                onClick={() => setWidgetOpen(false)}
              >
                <div className="vinyl-icon" aria-hidden="true" />
                <span style={{ fontSize: 13, fontWeight: 500, color: '#1d1d1f' }}>
                  Apostolic Messages
                </span>
              </Link>

              <div className="card share-card">
                {prayerSent ? (
                  <div style={{ textAlign: 'center', padding: 8 }}>
                    <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 8 }}>
                      We are praying with you.
                    </p>
                    <button
                      type="button"
                      className="share-submit-btn"
                      onClick={() => {
                        setPrayerSent(false);
                        setPrayerNote('');
                        setPrayerName('');
                      }}
                    >
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handlePrayerWidgetSubmit}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      width: '100%',
                    }}
                  >
                    <textarea
                      className="share-input"
                      rows={2}
                      placeholder="Drop a prayer request..."
                      value={prayerNote}
                      onChange={(e) => setPrayerNote(e.target.value)}
                    />
                    <input
                      type="text"
                      className="share-input"
                      placeholder="Your name"
                      style={{ fontSize: 12, marginTop: 6 }}
                      value={prayerName}
                      onChange={(e) => setPrayerName(e.target.value)}
                    />
                    <button type="submit" className="share-submit-btn">
                      Pray With Us
                    </button>
                  </form>
                )}
              </div>
            </div>

            <Link
              to="/visit/#the-refinery"
              className="card"
              style={{ padding: 0, background: 'transparent', alignItems: 'flex-start' }}
              onClick={() => setWidgetOpen(false)}
            >
              <div className="project-image">
                <img src={ASSETS.about.whoWeAreHero} alt="The Refinery Auditorium" />
              </div>
              <span style={{ fontSize: 16, fontWeight: 500, color: '#1d1d1f' }}>
                The Refinery · Sundays &amp; Wednesdays
              </span>
            </Link>

            <div className="news-grid">
              <Link
                to="/conclave/"
                className="news-item"
                onClick={() => setWidgetOpen(false)}
              >
                <img src={ASSETS.about.conclave} alt="The Conclave" />
                <h4>The Conclave</h4>
                <span className="read-time">3-Day Convocation</span>
              </Link>
              <Link
                to="/about-winepress/"
                className="news-item"
                onClick={() => setWidgetOpen(false)}
              >
                <img src={ASSETS.about.bibleStudy} alt="Winepress School of Discipleship" />
                <h4>Winepress School</h4>
                <span className="read-time">Discipleship Track</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          SLIDE-UP SIDE PANEL (.side-panel) & BLUR OVERLAY (.form-overlay)
          ==================================================================== */}
      <div
        className={`form-overlay${isDrawerOpen ? ' active' : ''}`}
        onClick={() => setDrawer({ type: 'closed' })}
        aria-hidden={!isDrawerOpen}
      />

      <aside
        className={`side-panel${isDrawerOpen ? ' active' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isDrawerOpen}
        aria-label="Details Panel"
      >
        {/* Mode A: Connect / Join RCN Warri Form (Matches #projectPanel) */}
        {drawer.type === 'connect' && (
          <>
            <div className="panel-header">
              <h2 className="panel-title">Want to connect with RCN Warri?</h2>
              <button
                type="button"
                className="close-btn"
                aria-label="Close panel"
                onClick={() => setDrawer({ type: 'closed' })}
              />
            </div>

            {connectSubmitted ? (
              <div style={{ paddingBlock: 24 }}>
                <p className="dm-drawer-eyebrow">Message Received</p>
                <h3 className="m-title" style={{ marginBottom: 16 }}>
                  Welcome to Remnant Christian Network Warri, {connectName}.
                </h3>
                <p style={{ fontSize: 17, lineHeight: '25px', marginBottom: 24 }}>
                  Our fellowship coordination team for <strong>{connectHub}</strong> will reach out
                  to you shortly at <strong>{connectEmail}</strong>. We look forward to worshipping
                  and praying with you.
                </p>
                <button
                  type="button"
                  className="submit-btn"
                  onClick={() => setDrawer({ type: 'closed' })}
                >
                  Return to About Page
                </button>
              </div>
            ) : (
              <form className="dm-form" onSubmit={handleConnectSubmit}>
                <div className="form-row">
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your Name"
                    required
                    value={connectName}
                    onChange={(e) => setConnectName(e.target.value)}
                  />
                  <input
                    type="email"
                    className="form-input"
                    placeholder="Your Email"
                    required
                    value={connectEmail}
                    onChange={(e) => setConnectEmail(e.target.value)}
                  />
                </div>

                <input
                  type="tel"
                  className="form-input"
                  placeholder="Your Telephone"
                  value={connectPhone}
                  onChange={(e) => setConnectPhone(e.target.value)}
                />

                <div>
                  <span className="form-label">I would like to join / enquire about:</span>
                  <div className="pills-container">
                    {ABOUT_CONNECT_INTERESTS.map((label) => (
                      <button
                        key={label}
                        type="button"
                        className={`pill-btn${connectInterests.includes(label) ? ' active' : ''}`}
                        onClick={() => toggleConnectInterest(label)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="form-label">Nearest Location / Prayer Hub:</span>
                  <div className="pills-container">
                    {ABOUT_CONNECT_HUBS.map((hub) => (
                      <button
                        key={hub}
                        type="button"
                        className={`pill-btn${connectHub === hub ? ' active' : ''}`}
                        onClick={() => setConnectHub(hub)}
                      >
                        {hub}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Share a prayer request, question, or message..."
                  value={connectMessage}
                  onChange={(e) => setConnectMessage(e.target.value)}
                />

                <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                  <label className="privacy-checkbox">
                    <input
                      type="checkbox"
                      checked={connectConsent}
                      onChange={(e) => setConnectConsent(e.target.checked)}
                      required
                    />
                    <span>I agree to receive follow-up communication from RCN Warri.</span>
                  </label>

                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </>
        )}

        {/* Mode B: Pastoral Team Profile Drawer */}
        {drawer.type === 'pastor' && (
          <>
            <div className="panel-header">
              <div>
                <p className="dm-drawer-eyebrow">Pastoral Team · {drawer.member.role}</p>
                <h2 className="panel-title">{drawer.member.name}</h2>
              </div>
              <button
                type="button"
                className="close-btn"
                aria-label="Close pastor profile"
                onClick={() => setDrawer({ type: 'closed' })}
              />
            </div>

            <div className="dm-drawer-hero">
              <img
                src={drawer.member.image}
                alt={drawer.member.name}
                className="dm-drawer-portrait"
                style={{ objectPosition: drawer.member.objectPosition }}
              />
              <div>
                <p className="dm-drawer-scripture">{drawer.member.scripture}</p>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {drawer.member.ministryFocus.map((f, i) => (
                    <li key={i} style={{ fontSize: 14, color: '#444444' }}>
                      — {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dm-drawer-body">
              {drawer.member.bioParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="dm-drawer-socials">
              {drawer.member.socials.youtube && (
                <a
                  href={drawer.member.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-drawer-social-pill"
                >
                  YouTube Messages
                </a>
              )}
              {drawer.member.socials.instagram && (
                <a
                  href={drawer.member.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-drawer-social-pill"
                >
                  Instagram
                </a>
              )}
              {drawer.member.socials.facebook && (
                <a
                  href={drawer.member.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-drawer-social-pill"
                >
                  Facebook
                </a>
              )}
              {drawer.member.socials.twitter && (
                <a
                  href={drawer.member.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-drawer-social-pill"
                >
                  X / Twitter
                </a>
              )}
              {drawer.member.socials.linkedin && (
                <a
                  href={drawer.member.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-drawer-social-pill"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </>
        )}

        {/* Mode C: Who We Are Pillar Full Reader Drawer */}
        {drawer.type === 'pillar' && (
          <>
            <div className="panel-header">
              <div>
                <p className="dm-drawer-eyebrow">{drawer.pillar.drawerEyebrow}</p>
                <h2 className="panel-title">{drawer.pillar.title}</h2>
              </div>
              <button
                type="button"
                className="close-btn"
                aria-label="Close section reader"
                onClick={() => setDrawer({ type: 'closed' })}
              />
            </div>

            <p className="dm-drawer-scripture">{drawer.pillar.drawerScripture}</p>

            <div className="dm-drawer-body">
              {drawer.pillar.drawerParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {drawer.pillar.numberedOrders && (
              <ol className="dm-drawer-orders">
                {drawer.pillar.numberedOrders.map((order, idx) => (
                  <li key={idx}>
                    <span>0{idx + 1}</span>
                    <div>{order}</div>
                  </li>
                ))}
              </ol>
            )}

            {drawer.pillar.pillarsBreakdown && (
              <div className="dm-drawer-pillars">
                {drawer.pillar.pillarsBreakdown.map((item) => (
                  <div key={item.label} className="dm-drawer-pillar">
                    <h4>{item.label}</h4>
                    <p>{item.detail}</p>
                  </div>
                ))}
              </div>
            )}

            <div style={{ marginTop: 'auto', paddingTop: 16 }}>
              <Link
                to={drawer.pillar.ctaTo}
                className="submit-btn"
                style={{ display: 'block', textAlign: 'center' }}
                onClick={() => setDrawer({ type: 'closed' })}
              >
                {drawer.pillar.ctaLabel}
              </Link>
            </div>
          </>
        )}

        {/* Mode D: Core Value Reflection Drawer */}
        {drawer.type === 'value' && (
          <>
            <div className="panel-header">
              <div>
                <p className="dm-drawer-eyebrow">Core Value · {drawer.item.index}</p>
                <h2 className="panel-title">{drawer.item.name}</h2>
              </div>
              <button
                type="button"
                className="close-btn"
                aria-label="Close core value"
                onClick={() => setDrawer({ type: 'closed' })}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <img
                src={drawer.item.image}
                alt={drawer.item.name}
                style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', borderRadius: 4 }}
              />
            </div>

            <p style={{ fontSize: 18, fontWeight: 500, marginBottom: 14 }}>{drawer.item.pillar}</p>
            <p className="dm-drawer-scripture">{drawer.item.scripture}</p>
            <div className="dm-drawer-body">
              <p>{drawer.item.description}</p>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 16 }}>
              <button
                type="button"
                className="submit-btn"
                onClick={() => {
                  setConnectSubmitted(false);
                  setDrawer({ type: 'connect' });
                }}
              >
                Connect With RCN Warri
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
};
