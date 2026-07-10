import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  fullBleed?: boolean;
  className?: string;
}

export function Container({ children, fullBleed = false, className = "" }: ContainerProps) {
  if (fullBleed) {
    return (
      <div className={`w-full ${className}`}>
        {children}
      </div>
    );
  }

  // Generous editorial whitespace on the sides
  return (
    <div className={`max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 w-full ${className}`}>
      {children}
    </div>
  );
}
