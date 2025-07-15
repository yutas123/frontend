import { useState } from 'react';
import type { FileWithPath } from 'react-dropzone';
import { documentUploadService } from '../services/documentUploadService';
import type { SelectedFile } from '../types/documentUpload';

export const useDocumentUpload = () => {
  const [files, setFiles] = useState<SelectedFile[]>([]);

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const addFiles = (files: FileWithPath[]) => {
    setFiles((prev) => [
      ...prev,
      ...files.map((file): SelectedFile => {
        return {
          file: file,
          name: file.name,
          hasUploaded: false,
          progress: 0,
          relativePath: file.relativePath || file.webkitRelativePath,
        };
      }),
    ]);
  };

  const clearFiles = () => {
    setFiles([]);
  };

  const uploadFiles = async (propertyId: string) => {
    try {
      await Promise.all(
        files.map(async (file, index) => {
          const sasUrl = await documentUploadService.getUploadUrl(propertyId);
          await documentUploadService.uploadFiles(sasUrl, file, (percent) => {
            setFiles((prev) => {
              prev[index].progress = percent;
              if (prev[index].progress === 100) {
                prev[index].hasUploaded = true;
              }
              return prev;
            });
          });
        })
      );
    } catch (error) {
      // TODO: エラーハンドリング
      console.log(error);
    }
  };

  return {
    files,
    removeFile,
    addFiles,
    clearFiles,
    uploadFiles,
  };
};
