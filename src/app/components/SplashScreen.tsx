'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

type Phase = 'entering' | 'visible' | 'exiting';

function resolveLogoTransitionClass(phase: Phase): string {
  if (phase === 'entering') {
    return 'translate-y-2 scale-95 opacity-0 blur-sm';
  }
  if (phase === 'exiting') {
    return 'scale-105 opacity-0';
  }
  return 'blur-0 translate-y-0 scale-100 opacity-100';
}

export function SplashScreen() {
  const [phase, setPhase] = useState<Phase>('entering');
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // entering → visible after the CSS transition completes (500ms)
    const t1 = setTimeout(() => setPhase('visible'), 500);
    // visible → exiting after hold period
    const t2 = setTimeout(() => setPhase('exiting'), 1800);
    // unmount after exit transition completes (600ms)
    const t3 = setTimeout(() => setMounted(false), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (!mounted) {
    return null;
  }

  const isExiting = phase === 'exiting';

  return (
    <div
      className={`bg-background fixed inset-0 z-9999 flex items-center justify-center transition-opacity duration-600 ease-in-out ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <Image
        src='/assets/logo.png'
        alt='ConvaPlan'
        width={560}
        height={340}
        priority
        className={`transition-all duration-500 ease-out ${resolveLogoTransitionClass(phase)}`}
      />
    </div>
  );
}
