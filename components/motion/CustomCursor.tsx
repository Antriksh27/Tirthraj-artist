"use client";

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePathname } from 'next/navigation';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    // Check if it's a touch device
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    // Hide default cursor globally
    document.documentElement.classList.add('hide-cursor');
    
    // Add custom style to inject via JS to hide cursor
    const style = document.createElement('style');
    style.id = 'custom-cursor-style';
    style.innerHTML = `
      * { cursor: none !important; }
    `;
    document.head.appendChild(style);

    const ctx = gsap.context(() => {
      const cursor = cursorRef.current;
      const follower = followerRef.current;

      if (!cursor || !follower) return;

      gsap.set(cursor, { xPercent: -50, yPercent: -50 });
      gsap.set(follower, { xPercent: -50, yPercent: -50 });

      const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
      const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });
      
      const xToFollower = gsap.quickTo(follower, "x", { duration: 0.6, ease: "power3.out" });
      const yToFollower = gsap.quickTo(follower, "y", { duration: 0.6, ease: "power3.out" });

      const onMouseMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
        xToFollower(e.clientX);
        yToFollower(e.clientY);
      };

      const onMouseEnter = () => {
        gsap.to(follower, { scale: 2.5, backgroundColor: 'transparent', border: '1px solid currentColor', duration: 0.3 });
        gsap.to(cursor, { scale: 0, duration: 0.3 });
      };

      const onMouseLeave = () => {
        gsap.to(follower, { scale: 1, backgroundColor: 'currentColor', border: 'none', duration: 0.3 });
        gsap.to(cursor, { scale: 1, duration: 0.3 });
      };

      window.addEventListener("mousemove", onMouseMove);

      // We re-bind interactables whenever pathname changes
      const bindInteractables = () => {
        const interactables = document.querySelectorAll('a, button, input, textarea, select, [role="button"]');
        interactables.forEach(el => {
          el.addEventListener('mouseenter', onMouseEnter);
          el.addEventListener('mouseleave', onMouseLeave);
        });
        return interactables;
      };

      // Set timeout to allow DOM to update after navigation
      let interactables: NodeListOf<Element>;
      setTimeout(() => {
        interactables = bindInteractables();
      }, 500);

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        if (interactables) {
          interactables.forEach(el => {
            el.removeEventListener('mouseenter', onMouseEnter);
            el.removeEventListener('mouseleave', onMouseLeave);
          });
        }
      };
    });

    return () => {
      ctx.revert();
      const styleEl = document.getElementById('custom-cursor-style');
      if (styleEl) styleEl.remove();
      document.documentElement.classList.remove('hide-cursor');
    };
  }, [isTouchDevice, pathname]); // Re-run effect on pathname change to bind new elements

  if (isTouchDevice) return null;

  return (
    <>
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-background pointer-events-none z-[9999] mix-blend-difference"
      />
      <div 
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full bg-background pointer-events-none z-[9998] mix-blend-difference opacity-50"
      />
    </>
  );
}
