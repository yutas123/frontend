import { usePDFContext } from './usePDFContext';

export const usePDFBoundingBox = () => {
  const isShowBoundingBox = usePDFContext((state) => state.isShowBoundingBox);
  const toggleShowBoundingBox = usePDFContext((state) => state.toggleShowBoundingBox);

  return {
    isShowBoundingBox,
    toggleShowBoundingBox,
  };
};
