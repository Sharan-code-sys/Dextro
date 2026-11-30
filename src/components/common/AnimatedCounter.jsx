import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

function AnimatedCounter({ value, prefix = '', suffix = '', className = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startVal = prevValueRef.current;
    const endVal = value;
    prevValueRef.current = endVal;

    if (prefersReducedMotion || startVal === endVal) {
      const id = window.requestAnimationFrame(() => setDisplayValue(endVal));
      return () => window.cancelAnimationFrame(id);
    }

    const duration = 520;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const nextVal = Math.round(startVal + (endVal - startVal) * eased);
      setDisplayValue(nextVal);
      if (t < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value, prefersReducedMotion]);

  return (
    <span className={`dx-tabular ${className}`}>
      {prefix}
      {new Intl.NumberFormat('en-IN').format(displayValue)}
      {suffix}
    </span>
  );
}

export default AnimatedCounter;
