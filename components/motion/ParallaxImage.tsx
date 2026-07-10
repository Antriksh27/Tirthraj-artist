"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image, { ImageProps } from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ParallaxImageProps extends Omit<ImageProps, 'className'> {
  containerClassName?: string;
  imageClassName?: string;
  speed?: number; // usually between 0.1 and 1
}

export function ParallaxImage({ 
  containerClassName = "", 
  imageClassName = "", 
  speed = 0.5,
  ...props 
}: ParallaxImageProps) {
  const container = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (!container.current || !imageRef.current) return;

    // We scale the image up slightly so we have room to move it up and down without exposing the background
    gsap.set(imageRef.current, { scale: 1.15, transformOrigin: 'center center' });

    gsap.to(imageRef.current, {
      yPercent: 15 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: container.current,
        start: 'top bottom', // when top of container hits bottom of viewport
        end: 'bottom top',   // when bottom of container hits top of viewport
        scrub: true,
      }
    });

  }, { scope: container });

  return (
    <div ref={container} className={`relative overflow-hidden ${containerClassName}`}>
      <Image 
        ref={imageRef}
        {...props} 
        className={`object-cover object-center ${imageClassName}`} 
        style={{ willChange: 'transform' }} // Optimization for smooth scrolling
      />
    </div>
  );
}
