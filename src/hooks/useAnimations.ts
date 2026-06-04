import { useEffect, useRef, useState } from 'react';

interface UseCounterProps {
  from: number;
  to: number;
  duration: number;
  shouldStart?: boolean;
}

export function useCounter({ from, to, duration, shouldStart = true }: UseCounterProps) {
  const [count, setCount] = useState(from);
  const countRef = useRef(from);

  useEffect(() => {
    if (!shouldStart) return;

    let animationFrameId: number;
    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      const easeOutQuad = 1 - (1 - progress) * (1 - progress);
      const currentValue = from + (to - from) * easeOutQuad;

      countRef.current = Math.floor(currentValue);
      setCount(countRef.current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [from, to, duration, shouldStart]);

  return count;
}

export function useInViewOnce(ref: React.RefObject<HTMLElement>, margin = '-80px') {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { margin }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, margin]);

  return inView;
}
