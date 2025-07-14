const useBasePath = () => {
  return process.env.NODE_ENV === 'development' ? '' : process.env.NEXT_PUBLIC_APP_BASE_PATH || '';
};

export default useBasePath;
