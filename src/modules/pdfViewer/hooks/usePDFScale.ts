import { useCallback, useMemo } from 'react';
import { PRESET_SCALES } from '../types/pdfViewer';
import { usePDFContext } from './usePDFContext';

export const usePDFScale = () => {
  const scale = usePDFContext((s) => s.scale);
  const setScale = usePDFContext((s) => s.setScale);

  const generateCSSVariables = useCallback((scaleFactor: number) => {
    return {
      '--total-scale-factor': scaleFactor.toString(),
      '--scale-round-x': '1px',
      '--scale-round-y': '1px',
    } as Record<string, string>;
  }, []);

  const cssVariables = useMemo(() => generateCSSVariables(scale), [scale, generateCSSVariables]);

  const zoomIn = useCallback(() => {
    const currentIndex = PRESET_SCALES.findIndex((s) => s >= scale);
    const nextScale =
      currentIndex < PRESET_SCALES.length - 1 ? PRESET_SCALES[currentIndex + 1] : Math.min(scale * 1.25, 5.0);
    setScale(nextScale);
  }, [scale, setScale]);

  const zoomOut = useCallback(() => {
    const currentIndex = PRESET_SCALES.findIndex((s) => s >= scale);
    const prevScale = currentIndex > 0 ? PRESET_SCALES[currentIndex - 1] : Math.max(scale / 1.25, 0.1);
    setScale(prevScale);
  }, [scale, setScale]);

  const resetZoom = useCallback(() => {
    generateCSSVariables(1.0);
    setScale(1.0);
  }, [setScale, generateCSSVariables]);

  const wheelHandler = useCallback(
    (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const factor = Math.exp(-e.deltaY / 1000);
      const nextScale = Math.min(5, Math.max(0.1, scale * factor));
      setScale(nextScale);
    },
    [scale, setScale]
  );

  return {
    scale,
    setScale,
    zoomIn,
    zoomOut,
    resetZoom,
    wheelHandler,
    cssVariables,
  };
};
