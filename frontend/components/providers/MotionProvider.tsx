'use client';

import { LazyMotion, domAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <LazyMotion features={domAnimation} strict>
      <div data-reduced-motion={reducedMotion}>{children}</div>
    </LazyMotion>
  );
}
