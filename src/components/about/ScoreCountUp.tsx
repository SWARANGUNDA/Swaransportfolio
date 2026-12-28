import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { useMotionPreference } from '../../context/MotionContext';

interface ScoreCountUpProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

export const ScoreCountUp: React.FC<ScoreCountUpProps> = ({
  value,
  decimals = 1,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { allowMotion } = useMotionPreference();
  const [display, setDisplay] = useState<string>(value.toFixed(decimals));
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!inView || !allowMotion || hasAnimatedRef.current) {
      setDisplay(value.toFixed(decimals));
      return;
    }

    hasAnimatedRef.current = true;
    const duration = 720;
    const start = performance.now();
    const from = value * 0.72;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (value - from) * eased;
      setDisplay(current.toFixed(decimals));
      if (t < 1) rafId = window.requestAnimationFrame(tick);
      else setDisplay(value.toFixed(decimals));
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, allowMotion, value, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
};
