"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from './Container';
import { getSeriesBySlug } from '@/lib/data/queries';
import { MagneticLink } from '@/components/motion/MagneticLink';

const links = [
  { href: '/works', label: 'Works' },
  { href: '/lineage', label: 'Lineage' },
  { href: '/exhibitions', label: 'Exhibitions' },
  { href: '/inquire', label: 'Inquire' },
];

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-background border-b border-border-hairline sticky top-0 z-50">
      <Container>
        <div className="flex justify-between items-center h-24">
          <Link href="/" className="font-serif text-2xl tracking-wide text-foreground">
            Tirthraj Sinh Zala
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-12">
            {links.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + '/');
              
              // Determine if we're on a series page inside /works/[series]
              let activeColorClass = "bg-foreground"; // default underline color
              if (isActive && link.href === '/works') {
                const parts = pathname.split('/');
                if (parts.length >= 3) {
                  const seriesSlug = parts[2];
                  const series = getSeriesBySlug(seriesSlug);
                  if (series) {
                    if (series.colorTag === 'indigo') activeColorClass = "bg-series-indigo";
                    else if (series.colorTag === 'red') activeColorClass = "bg-series-red";
                    else if (series.colorTag === 'electric-blue') activeColorClass = "bg-series-electric-blue";
                  }
                }
              }

              return (
                <MagneticLink key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-sm tracking-wide text-foreground hover:text-ink-muted transition-colors relative inline-block px-2 py-1`}
                  >
                    {link.label}
                    {isActive && (
                      <span className={`absolute left-2 right-2 -bottom-1 h-[1px] ${activeColorClass}`} />
                    )}
                  </Link>
                </MagneticLink>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-foreground p-2 text-sm uppercase tracking-widest"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-24 bg-background z-40 flex flex-col p-8 space-y-8 h-[calc(100vh-6rem)]">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-3xl text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
