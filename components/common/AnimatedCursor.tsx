'use client';
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export type Waypoint = { x: number; y: number; click?: boolean };

interface Props {
  waypoints: Waypoint[];
  startDelay?: number;
}

export default function AnimatedCursor({ waypoints, startDelay = 1800 }: Props) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;
    let idx = 0;
    let cancelled = false;

    const step = async () => {
      if (cancelled) return;
      const wp = waypoints[idx];
      el.style.transition = 'left 1.3s cubic-bezier(0.45,0,0.35,1), top 1.3s cubic-bezier(0.45,0,0.35,1)';
      el.style.left = `${wp.x}%`;
      el.style.top  = `${wp.y}%`;
      await new Promise(r => setTimeout(r, 1300));
      if (cancelled) return;
      if (wp.click) {
        setRipple({ x: wp.x, y: wp.y, key: Date.now() });
        await new Promise(r => setTimeout(r, 700));
        if (!cancelled) setRipple(null);
        await new Promise(r => setTimeout(r, 350));
      } else {
        await new Promise(r => setTimeout(r, 500));
      }
      idx = (idx + 1) % waypoints.length;
      if (!cancelled) step();
    };

    const t = setTimeout(step, startDelay);
    return () => { cancelled = true; clearTimeout(t); };
  }, [waypoints, startDelay]);

  const first = waypoints[0];

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* Cursor arrow */}
      <div
        ref={cursorRef}
        className="absolute"
        style={{
          left: `${first.x}%`,
          top: `${first.y}%`,
          filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.4))',
        }}
      >
        <svg width="22" height="26" viewBox="0 0 20 24" fill="none">
          <path d="M2 2L17.5 12.5L10.5 14L8 22L2 2Z" fill="white" stroke="#1f2937" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Click ripple */}
      {ripple && (
        <motion.div
          key={ripple.key}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ left: `${ripple.x}%`, top: `${ripple.y}%` }}
        >
          <motion.div
            className="w-10 h-10 rounded-full border-2 border-primary"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          />
        </motion.div>
      )}
    </div>
  );
}
