import React, { useEffect, useState, useRef } from 'react';
interface UseScrollAnimationOptions {
  threshold?: number;
  delay?: number;
}
export function useScrollAnimation(options: UseScrollAnimationOptions = {}) {
  const {
    threshold = 0.1,
    delay = 0
  } = options;
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          setIsVisible(true);
        }, delay);
        observer.unobserve(element);
      }
    }, {
      threshold
    });
    observer.observe(element);
    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, delay]);
  return {
    elementRef,
    isVisible
  };
}