'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './AnimatedCounter.module.css';

export default function AnimatedCounter({
  target,
  suffix = '',
  decimals = 0,
  ariaLabel,
  durationMs = 1100,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  ariaLabel?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [text, setText] = useState('0');

  const formatter = useMemo(() => {
    const d = Math.max(0, decimals);
    return (value: number) => {
      if (d > 0) return value.toFixed(d);
      return String(Math.round(value));
    };
  }, [decimals]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;

        observer.disconnect();

        const start = performance.now();
        const animate = (t: number) => {
          const elapsed = t - start;
          const progress = Math.min(1, elapsed / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
          const value = target * eased;
          setText(formatter(value));
          if (progress < 1) requestAnimationFrame(animate);
        };

        requestAnimationFrame(animate);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [durationMs, formatter, target]);

  return (
    <span ref={ref} className={styles.value} aria-label={ariaLabel}>
      {text}
      {suffix}
    </span>
  );
}

