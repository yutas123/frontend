import { useState } from 'react';

export const useFile = () => {
  const [files, setFiles] = useState<File[]>([]);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const addFiles = (files: File[]) => {
    setFiles((prev) => [...prev, ...Array.from(files)]);
  };

  const clearFiles = () => {
    setFiles([]);
  };

  return {
    files,
    removeFile,
    addFiles,
    clearFiles,
  };
};
