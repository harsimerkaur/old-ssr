import { useState, useEffect, useRef } from 'react';
import { hasIntersectionObserver } from '../constants/AppConstants';

export function useComponentDidMount(func) {
  useEffect(func, []);
}

export function useComponentWillMount(func) {
  const willMount = useRef(true);
  if (willMount.current) {
    func();
  }
  useComponentDidMount(() => {
    willMount.current = false;
  });
}

export function useIsMounted() {
  const isMounted = useRef(false);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);
  return isMounted;
}

export function useIsInView(margin = '0px') {
  const [isIntersecting, setIntersecting] = useState(false);
  const ref = useRef();
  useEffect(() => {
    if (!hasIntersectionObserver) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIntersecting(entry.isIntersecting);
      },
      { rootMargin: margin }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.unobserve(ref.current);
    };
  }, []);
  return [ref, isIntersecting];
}
