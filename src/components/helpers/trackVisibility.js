import { useEffect } from 'react';
import { hasIntersectionObserver } from '../../constants/AppConstants';

const config = {
  // even when half of the element is visible, fire tracking
  threshold: 0.5,
};

export default function useVisibility(ref, callback) {
  useEffect(() => {
    let observer;
    if (!hasIntersectionObserver) {
      // await import('intersection-observer'); => then make top function async
      return;
    }
    function onIntersection(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.intersectionRatio > 0) {
          callback(entry);
          observer.unobserve(entry.target);
        }
      });
    }
    observer = new IntersectionObserver(onIntersection, config);
    if (ref.current) {
      observer.observe(ref.current);
    }
  }, []);
}
