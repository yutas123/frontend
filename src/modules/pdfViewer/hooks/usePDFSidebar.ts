import { usePDFContext } from './usePDFContext';

export const usePDFSidebar = () => {
  const sidebarOpen = usePDFContext((state) => state.sidebarOpen);
  const setSidebarOpen = usePDFContext((state) => state.setSidebarOpen);
  const toggleSidebar = usePDFContext((state) => state.toggleSidebar);

  return {
    sidebarOpen,
    setSidebarOpen,
    toggleSidebar,
  };
};
