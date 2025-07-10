import { useState } from 'react';
import type { SelectedFile } from '../types/documentUpload';

export const useFile = () => {
  const [files, setFiles] = useState<SelectedFile[]>([]);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const addFiles = (files: File[]) => {
    setFiles((prev) => [
      ...prev,
      ...files.map((file): SelectedFile => {
        return {
          file: file,
          progress: 0,
        };
      }),
    ]);
  };

  const clearFiles = () => {
    setFiles([]);
  };

  const updateProgress = (target: number, progress: number) => {
    setFiles((prev): SelectedFile[] => {
      return prev.map((file, index): SelectedFile => {
        if (index === target) {
          file.progress = progress;
        }
        return file;
      });
    });
  };

  return {
    files,
    removeFile,
    addFiles,
    clearFiles,
    updateProgress,
  };
};
