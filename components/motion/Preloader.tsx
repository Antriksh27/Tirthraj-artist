"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePathname } from 'next/navigation';

export function Preloader({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [hasPlayed, setHasPlayed] = useState(false);
  const pathname = usePathname();
  
  // Only play on the homepage, and only once per session
  const shouldPlay = pathname === '/' && !hasPlayed;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const played = sessionStorage.getItem('preloader-played');
      if (played === 'true') {
        setHasPlayed(true);
      }
    }
  }, []);

  useEffect(() => {
    if (!shouldPlay) return;

    // Temporarily hide scrolling
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (!path) return;

      // Get the length of the path for stroke-dasharray animation
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length, opacity: 1 });
      gsap.set('.preloader-content', { opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          setHasPlayed(true);
          sessionStorage.setItem('preloader-played', 'true');
          
          // Animate the actual page content in
          gsap.to('.preloader-content', { opacity: 1, duration: 1, ease: 'power2.out' });
        }
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power3.inOut',
      })
      .to('.preloader-overlay', {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      }, '+=0.2');
    }, container);

    return () => ctx.revert();
  }, [shouldPlay]);

  if (!shouldPlay && hasPlayed) {
    return <>{children}</>;
  }

  return (
    <div ref={container}>
      {/* Overlay */}
      <div className="preloader-overlay fixed inset-0 z-[100] bg-background flex items-center justify-center pointer-events-none">
        <svg 
          width="200" 
          height="200" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-32 h-32 md:w-48 md:h-48 text-foreground"
        >
          {/* Abstract elegant sweeping path, resembling artist linework */}
          <path
            ref={pathRef}
            d="M 10 90 C 40 90, 20 10, 50 10 C 80 10, 60 90, 90 90"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ opacity: 0 }}
          />
        </svg>
      </div>
      
      {/* Content wrapper */}
      <div className={shouldPlay ? "preloader-content opacity-0" : ""}>
        {children}
      </div>
    </div>
  );
}
