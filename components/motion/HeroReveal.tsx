"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function HeroReveal({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const played = sessionStorage.getItem('hero-played');
    if (!played) {
      gsap.set(container.current, { opacity: 0, y: 20 });
      gsap.to(
        container.current,
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power3.out',
          delay: 0.2
        }
      );
      sessionStorage.setItem('hero-played', 'true');
    }
  }, { scope: container });

  return <div ref={container} className={className}>{children}</div>;
}
