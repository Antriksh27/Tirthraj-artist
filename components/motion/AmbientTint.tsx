"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function AmbientTint({ colorClass }: { colorClass: string }) {
  const tintRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tint = tintRef.current;
    if (!tint) return;

    gsap.set(tint, { opacity: 0 });

    gsap.to(tint, {
      opacity: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      }
    });
  }, { scope: tintRef });

  return (
    <div 
      ref={tintRef} 
      className={`fixed inset-0 pointer-events-none -z-10 ${colorClass}`} 
    />
  );
}
