"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Baby,
  Cake,
  Camera,
  Crown,
  Flame,
  Flower2,
  Gem,
  Gift,
  Heart,
  PartyPopper,
  Sparkles,
  Star,
  Sun,
  Wine,
} from 'lucide-react';
import EventOrbitEffects from './EventOrbitEffects';
import styles from './EventOrbit.module.css';

const ORBIT_EVENTS = [
  {
    id: 'wedding',
    category: 'Wedding',
    title: 'Grand Floral Wedding Decor',
    description: 'Bespoke floral arches, chandeliers, and romantic ceremony aisles.',
    image: '/images/service2.png',
    accent: '#0f766e',
    bgLight: '#e6f6f2',
    bgGlow: 'rgba(15, 118, 110, 0.22)',
    ringColor: 'rgba(15, 118, 110, 0.2)',
    balloons: ['#14b8a6', '#99f6e4', '#d4af37'],
    flowerPalette: ['#fda4af', '#fecdd3', '#fef3c7', '#ffffff'],
    orbitItems: [
      { label: 'Floral Mandap', Icon: Flower2 },
      { label: 'Wedding Rings', Icon: Gem },
      { label: 'Chandeliers', Icon: Sparkles },
      { label: 'Aisle Candles', Icon: Flame },
    ],
  },
  {
    id: 'birthday',
    category: 'Birthday',
    title: 'Luxury Birthday Backdrops',
    description: 'Statement balloon garlands, neon signage, and custom pedestal styling.',
    image: '/images/02.jpg',
    accent: '#d97706',
    bgLight: '#fef3da',
    bgGlow: 'rgba(217, 119, 6, 0.22)',
    ringColor: 'rgba(217, 119, 6, 0.22)',
    balloons: ['#f59e0b', '#fde68a', '#fb923c'],
    flowerPalette: ['#fde68a', '#fbbf24', '#fb923c'],
    orbitItems: [
      { label: 'Tiered Cake', Icon: Cake },
      { label: 'Balloon Arch', Icon: PartyPopper },
      { label: 'Neon Signage', Icon: Sparkles },
      { label: 'Surprise Gifts', Icon: Gift },
    ],
  },
  {
    id: 'baby-shower',
    category: 'Baby Shower',
    title: 'Dreamy Baby Shower Themes',
    description: 'Pastel arches, adorable props, and warm welcoming backdrops.',
    image: '/images/09.jpg',
    accent: '#db2777',
    bgLight: '#fce8f3',
    bgGlow: 'rgba(219, 39, 119, 0.22)',
    ringColor: 'rgba(219, 39, 119, 0.22)',
    balloons: ['#f472b6', '#fbcfe8', '#e879f9'],
    flowerPalette: ['#f9a8d4', '#fbcfe8', '#f472b6'],
    orbitItems: [
      { label: 'Welcome Baby', Icon: Baby },
      { label: 'Pastel Props', Icon: Heart },
      { label: 'Photo Booth', Icon: Camera },
      { label: 'Starry Backdrop', Icon: Star },
    ],
  },
  {
    id: 'baby-welcome',
    category: 'Baby Welcome',
    title: 'Traditional Baby Welcome',
    description: 'Fresh marigold & rose petal rangoli pathways with festive balloons.',
    image: '/images/10.jpg',
    accent: '#ea580c',
    bgLight: '#ffede0',
    bgGlow: 'rgba(234, 88, 12, 0.22)',
    ringColor: 'rgba(234, 88, 12, 0.22)',
    balloons: ['#fb923c', '#fdba74', '#f43f5e'],
    flowerPalette: ['#f97316', '#facc15', '#e11d48', '#fb923c'],
    orbitItems: [
      { label: 'Petal Rangoli', Icon: Flower2 },
      { label: 'Festive Diyas', Icon: Sun },
      { label: 'Foil Letters', Icon: Star },
      { label: 'Warm Blessings', Icon: Heart },
    ],
  },
  {
    id: 'bride-to-be',
    category: 'Bride To Be',
    title: 'Chic Bride-To-Be Suites',
    description: 'Rose-gold shimmer backdrops, foil accents, and celebratory props.',
    image: '/images/bride to be/02.jpg',
    accent: '#9333ea',
    bgLight: '#f3e8ff',
    bgGlow: 'rgba(147, 51, 234, 0.22)',
    ringColor: 'rgba(147, 51, 234, 0.22)',
    balloons: ['#a855f7', '#e9d5ff', '#f472b6'],
    flowerPalette: ['#c084fc', '#f472b6', '#e9d5ff'],
    orbitItems: [
      { label: 'Bride Crown', Icon: Crown },
      { label: 'Diamond Foil', Icon: Gem },
      { label: 'Champagne Pop', Icon: Wine },
      { label: 'Shimmer Wall', Icon: Sparkles },
    ],
  },
];

const ITEM_COUNT = ORBIT_EVENTS.length;
const BASE_SLOTS = ORBIT_EVENTS.map((_, idx) => (idx + 0.5) / ITEM_COUNT);
const INNER_ITEM_COUNT = 4;
const INNER_SLOTS = [0.125, 0.375, 0.625, 0.875];
const ARC_START_DEG = 192;
const ARC_SPAN_DEG = 204; // 192deg (left) -> 90deg (apex) -> -12deg (right)
const ORBIT_SPEED = 0.03; // full cycle ~33 seconds

function computeOrbitPosition(t, radiusX, radiusY) {
  const angleDeg = ARC_START_DEG - t * ARC_SPAN_DEG;
  const angleRad = (angleDeg * Math.PI) / 180;

  const x = radiusX * Math.cos(angleRad);
  const y = -radiusY * Math.sin(angleRad);

  const sinVal = Math.max(0, Math.sin(angleRad));
  const scale = 0.66 + 0.4 * Math.pow(sinVal, 0.85);

  // Fade strictly above the horizon (178deg .. 2deg) so cards never peek below the baseline
  let opacity = 1;
  if (angleDeg >= 178 || angleDeg <= 2) {
    opacity = 0;
  } else if (angleDeg > 160) {
    opacity = (178 - angleDeg) / 18;
  } else if (angleDeg < 20) {
    opacity = (angleDeg - 2) / 18;
  }

  const zIndex = 20 + Math.round(sinVal * 20);
  const tiltDeg = (0.5 - t) * -9;

  return { x, y, scale, opacity, zIndex, tiltDeg, sinVal };
}

function computeInnerOrbitPosition(t, radiusX, radiusY) {
  const angleDeg = 188 - t * 196;
  const angleRad = (angleDeg * Math.PI) / 180;

  const x = radiusX * 0.62 * Math.cos(angleRad);
  const y = -radiusY * 0.54 * Math.sin(angleRad);

  const sinVal = Math.max(0, Math.sin(angleRad));
  const scale = 0.86 + 0.16 * sinVal;

  let opacity = 1;
  if (angleDeg >= 176 || angleDeg <= 4) {
    opacity = 0;
  } else if (angleDeg > 158) {
    opacity = (176 - angleDeg) / 18;
  } else if (angleDeg < 22) {
    opacity = (angleDeg - 4) / 18;
  }

  const zIndex = 6 + Math.round(sinVal * 6);
  return { x, y, scale, opacity, zIndex };
}

export default function EventOrbit() {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const innerItemRefs = useRef([]);
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef(null);
  const pausedRef = useRef(false);
  const dimensionsRef = useRef({ radiusX: 560, radiusY: 350 });

  const [activeIndex, setActiveIndex] = useState(2); // Center apex card initially
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const activeIndexRef = useRef(2);

  useEffect(() => {
    pausedRef.current = hoveredIndex !== null;
  }, [hoveredIndex]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateDimensions = () => {
      const width = stageEl.clientWidth || 1280;
      const radiusX = Math.max(145, width * 0.415);
      const radiusY = Math.max(175, Math.min(370, width * 0.29));
      // Guarantee close spacing without adjacent card overlap at any viewport width
      const sideDx = radiusX * 0.385;
      const cardW = Math.round(Math.min(258, Math.max(84, sideDx * 1.12)));
      const cardH = Math.round(cardW * 1.12);

      dimensionsRef.current = { radiusX, radiusY };
      stageEl.style.setProperty('--rx', `${radiusX}px`);
      stageEl.style.setProperty('--ry', `${radiusY}px`);
      stageEl.style.setProperty('--card-w', `${cardW}px`);
      stageEl.style.setProperty('--card-h', `${cardH}px`);
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);
    observer.observe(stageEl);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId;
    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (targetOffsetRef.current !== null) {
        const diff = targetOffsetRef.current - offsetRef.current;
        if (Math.abs(diff) < 0.001) {
          offsetRef.current = ((targetOffsetRef.current % 1) + 1) % 1;
          targetOffsetRef.current = null;
        } else {
          offsetRef.current += diff * Math.min(1, dt * 8);
        }
      } else if (!pausedRef.current && !prefersReducedMotion) {
        offsetRef.current = (offsetRef.current + dt * ORBIT_SPEED) % 1;
      }

      const { radiusX, radiusY } = dimensionsRef.current;
      let bestIdx = activeIndexRef.current;
      let bestSin = -1;

      for (let i = 0; i < ITEM_COUNT; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const t = (((BASE_SLOTS[i] + offsetRef.current) % 1) + 1) % 1;
        const { x, y, scale, opacity, zIndex, tiltDeg, sinVal } =
          computeOrbitPosition(t, radiusX, radiusY);

        if (sinVal > bestSin) {
          bestSin = sinVal;
          bestIdx = i;
        }

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${tiltDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
      }

      for (let j = 0; j < INNER_ITEM_COUNT; j++) {
        const innerEl = innerItemRefs.current[j];
        if (!innerEl) continue;

        const tInner = (((INNER_SLOTS[j] - offsetRef.current * 1.15) % 1) + 1) % 1;
        const innerPos = computeInnerOrbitPosition(tInner, radiusX, radiusY);

        innerEl.style.transform = `translate3d(${innerPos.x.toFixed(2)}px, ${innerPos.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${innerPos.scale.toFixed(3)})`;
        innerEl.style.opacity = innerPos.opacity.toFixed(3);
        innerEl.style.zIndex = String(innerPos.zIndex);
      }

      if (bestIdx !== activeIndexRef.current) {
        activeIndexRef.current = bestIdx;
        setActiveIndex(bestIdx);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const focusEvent = (index) => {
    const currentOffset = offsetRef.current;
    const desiredMod = (((0.5 - BASE_SLOTS[index]) % 1) + 1) % 1;
    let delta = desiredMod - currentOffset;
    if (delta > 0.5) delta -= 1;
    if (delta < -0.5) delta += 1;
    targetOffsetRef.current = currentOffset + delta;
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  const displayIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const featuredEvent = ORBIT_EVENTS[displayIndex];

  return (
    <section
      id="event-orbit"
      className={styles.section}
      aria-label="Signature Events Showcase"
      style={{
        '--theme-accent': featuredEvent.accent,
        '--theme-bg': featuredEvent.bgLight,
        '--theme-glow': featuredEvent.bgGlow,
        '--theme-ring': featuredEvent.ringColor,
        '--balloon-1': featuredEvent.balloons[0],
        '--balloon-2': featuredEvent.balloons[1],
        '--balloon-3': featuredEvent.balloons[2],
      }}
    >
      {/* Theme-Aware Sky Animations (Balloons, Flowers, Poppers, Teddies, Crackers) */}
      <EventOrbitEffects activeEvent={featuredEvent} />

      <div className={`container ${styles.container}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.title}>
            Moments Around{' '}
            <span className={styles.highlight}>Your Joy</span>
          </h2>
        </div>
      </div>

      <div className={styles.orbitWrapper}>
        <div className={styles.orbitStage} ref={stageRef}>
          {/* Decorative Semi-Circle Orbital Rings */}
          <div className={styles.ringsLayer} aria-hidden="true">
            <div className={styles.outerRing}></div>
            <div className={styles.mainRing}></div>
            <div className={styles.innerRing}></div>
            <div className={styles.ambientGlow}></div>
          </div>

          {/* Inner Orbit Theme-Specific Items */}
          <div className={styles.orbitAnchor} aria-hidden="true">
            {featuredEvent.orbitItems.map((item, idx) => {
              const IconComponent = item.Icon;
              const initialInner = computeInnerOrbitPosition(INNER_SLOTS[idx], 560, 350);

              return (
                <div
                  key={`${featuredEvent.id}-${item.label}`}
                  ref={(el) => {
                    innerItemRefs.current[idx] = el;
                  }}
                  className={styles.themeOrbitItem}
                  style={{
                    transform: `translate3d(${initialInner.x.toFixed(2)}px, ${initialInner.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${initialInner.scale.toFixed(3)})`,
                    opacity: initialInner.opacity,
                    zIndex: initialInner.zIndex,
                  }}
                >
                  <span className={styles.themeOrbitIcon}>
                    <IconComponent size={13} />
                  </span>
                  <span className={styles.themeOrbitLabel}>{item.label}</span>
                </div>
              );
            })}
          </div>

          {/* Rotating Orbiting Photographs */}
          <div className={styles.orbitAnchor}>
            {ORBIT_EVENTS.map((event, idx) => {
              const initial = computeOrbitPosition(BASE_SLOTS[idx], 560, 350);
              const isHighlighted = idx === displayIndex;

              return (
                <button
                  key={event.id}
                  type="button"
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`${styles.photoCard} ${isHighlighted ? styles.photoCardActive : ''}`}
                  style={{
                    transform: `translate3d(${initial.x.toFixed(2)}px, ${initial.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${initial.tiltDeg.toFixed(2)}deg) scale(${initial.scale.toFixed(3)})`,
                    opacity: initial.opacity,
                    zIndex: initial.zIndex,
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onFocus={() => setHoveredIndex(idx)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() => focusEvent(idx)}
                  aria-label={`View ${event.category}: ${event.title}`}
                >
                  <div className={styles.photoFrame}>
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 640px) 130px, (max-width: 960px) 190px, 270px"
                      className={styles.photoImg}
                    />
                    <div className={styles.photoOverlay} />
                    <span
                      className={styles.photoTag}
                      style={{ backgroundColor: event.accent }}
                    >
                      {event.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className={styles.horizonLine} aria-hidden="true" />
        </div>

        {/* Compact Centerpiece Spotlight */}
        <div className={styles.spotlightCard}>
          <span
            className={styles.spotlightBadge}
            style={{ color: featuredEvent.accent }}
          >
            {featuredEvent.category}
          </span>
          <h3 className={styles.spotlightTitle}>{featuredEvent.title}</h3>
          <p className={styles.spotlightDesc}>{featuredEvent.description}</p>
          <Link href="/book" className={styles.spotlightBtn}>
            Book This Theme
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
