import { useEffect, useMemo, useState } from 'react';

type UseInViewOptions = {
  rootMargin?: string;
  threshold?: number;
  once?: boolean;
};

export function useInView<T extends Element>(
  ref: React.RefObject<T | null>,
  { rootMargin = '0px 0px -10% 0px', threshold = 0.1, once = true }: UseInViewOptions = {},
) {
  const [isInView, setIsInView] = useState(false);

  const options = useMemo(
    () => ({ root: null, rootMargin, threshold }),
    [rootMargin, threshold],
  );

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      if (entry.isIntersecting) {
        setIsInView(true);
        if (once) observer.disconnect();
      } else if (!once) {
        setIsInView(false);
      }
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, options, once]);

  return isInView;
}

