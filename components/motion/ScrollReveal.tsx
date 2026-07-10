"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ScrollReveal({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Use GSAP's set to initially hide element so it doesn't flash before fromTo
    gsap.set(container.current, { opacity: 0, y: 30 });
    
    gsap.to(
      container.current,
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container.current,
          start: 'top 85%',
        },
      }
    );
  }, { scope: container });

  return <div ref={container} className={className}>{children}</div>;
}
