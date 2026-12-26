import { useEffect } from 'react';
import { reducedMotionQuery } from '../constants/site';

export default function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia(reducedMotionQuery).matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll('.reveal').forEach((element) => {
      element.classList.add('reveal-ready');
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
}
