import { RefObject, useEffect, useState } from 'react';

interface ViewportVisibilityOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Tracks whether a DOM element is visible inside the viewport AND the browser
 * tab is active. Used to pause off-screen or hidden-tab idle animations cleanly.
 */
export const useViewportVisibility = (
  ref: RefObject<HTMLElement | null>,
  options: ViewportVisibilityOptions = {}
): boolean => {
  const { threshold = 0.05, rootMargin = '80px 0px' } = options;
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin]);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return inView && pageVisible;
};
