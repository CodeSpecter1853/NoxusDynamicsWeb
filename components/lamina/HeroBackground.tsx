'use client';

import { useEffect, useRef } from 'react';

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      el.style.opacity = '1';
      return;
    }

    let rafId = 0;

    const updateOpacity = () => {
      rafId = 0;
      const fadeDistance = Math.max(window.innerHeight * 0.65, 360);
      const progress = Math.min(Math.max(window.scrollY / fadeDistance, 0), 1);
      el.style.opacity = String(1 - progress);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateOpacity);
      }
    };

    updateOpacity();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-y-0 right-0 w-full lg:w-[54%] pointer-events-none select-none overflow-hidden will-change-[opacity]"
      style={{
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 20%, rgba(0,0,0,0.92) 45%, #000000 100%)',
        maskImage:
          'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 20%, rgba(0,0,0,0.92) 45%, #000000 100%)',
      }}
      aria-hidden="true"
    >
      <img
        src="/lamina/hero-bg.jpg"
        alt=""
        className="w-full h-full object-cover object-[center_74%] scale-[1.12] opacity-100"
      />
      {/* Subtle dark gradient behind the left-side headline only */}
      <div className="absolute inset-y-0 left-0 w-2/3 lg:w-1/3 bg-gradient-to-r from-[#0d0f0f]/80 via-[#0d0f0f]/35 to-transparent" />
    </div>
  );
}
