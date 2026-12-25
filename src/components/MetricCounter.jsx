import React, { useEffect, useRef, useState } from 'react';

export default function MetricCounter({ target, suffix = '', decimals = 0, label }) {
  const [display, setDisplay] = useState(decimals > 0 ? (0).toFixed(decimals) : '0');
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animated.current) return;
        animated.current = true;
        const duration = 1100;
        const start = performance.now();

        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = target * eased;
          setDisplay(
            decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString()
          );
          if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, decimals]);

  return (
    <div ref={ref} className="py-8 md:py-10 px-6 text-center md:text-left">
      <div className="text-5xl sm:text-6xl font-black tracking-tighter text-white">
        {display}
        {suffix}
      </div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/85">
        {label}
      </div>
    </div>
  );
}
