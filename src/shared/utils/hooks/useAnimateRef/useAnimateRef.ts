import { useEffect, useRef } from 'react';
import { useIsomorphicLayoutEffect } from '@/shared/utils/hooks/useIsomorphicLayoutEffect';

const useAnimateRef = ({ expanded }: { expanded: boolean }) => {
  const expandContentRef = useRef<HTMLDivElement>(null);
  const element = expandContentRef.current;
  const maxWidthRef = useRef<number>(0);
  const minWidthRef = useRef<number>(0);

  useEffect(() => {
    if (!element) return;
    if (expanded) {
      maxWidthRef.current = element.offsetWidth;
    } else {
      minWidthRef.current = element.offsetWidth;
    }
    return () => {
      if (expanded) {
        maxWidthRef.current = element.offsetWidth;
        minWidthRef.current = 0;
      } else {
        minWidthRef.current = element.offsetWidth;
        maxWidthRef.current = 0;
      }
      // element.style.width = 'auto';
    };
  }, [element, expanded]);

  useIsomorphicLayoutEffect(() => {
    if (!element) return;

    element.style.overflow = 'hidden';

    if (expanded) {
      element.style.transition = 'none';
      element.style.width = 'auto';
      const width = element.offsetWidth;
      maxWidthRef.current = width;
      element.style.width = `${minWidthRef.current}px`;
      void element.offsetWidth; // trigger reflow
      element.style.transition = '300ms';
      element.style.width = `${width}px`;
    } else {
      element.style.transition = 'none';
      element.style.width = 'auto';
      const width = element.offsetWidth;
      minWidthRef.current = width;
      element.style.width = `${maxWidthRef.current}px`;
      void element.offsetWidth; // trigger reflow
      element.style.transition = '300ms';
      element.style.width = `${minWidthRef.current}px`;
    }
  }, [expanded, element]);

  return expandContentRef;
};

export default useAnimateRef;
