"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.set(container.current, { opacity: 0 });
    gsap.to(
      container.current,
      { opacity: 1, duration: 1.5, ease: 'power2.out' }
    );
  }, { scope: container });

  return <div ref={container}>{children}</div>;
}
