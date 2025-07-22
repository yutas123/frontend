import type { FileWithPath } from 'react-dropzone';
import type { FormState, UseFormGetFieldState, UseFormSetValue, UseFormTrigger } from 'react-hook-form';
import { documentUploadService } from '../services/documentUploadService';
import type { UploadFile, UploadFileSchemaType } from '../types/documentUpload';

export const useDocumentUpload = (
  fileList: UploadFile[],
  setFileList: React.Dispatch<React.SetStateAction<UploadFile[]>>,
  setFormValue: UseFormSetValue<UploadFileSchemaType>,
  trigger: UseFormTrigger<UploadFileSchemaType>,
  getFieldState: UseFormGetFieldState<UploadFileSchemaType>,
  formState: FormState<UploadFileSchemaType>
) => {
  const handleOnChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files: FileWithPath[] = Array.from(e.target.files);
    addFiles(files);
  };

  const addFiles = async (files: FileWithPath[]) => {
    setFormValue('fileWithPath', files, { shouldValidate: true });

    const isValid = await trigger('fileWithPath');

    console.log(files);

    if (!isValid) {
      const { error } = getFieldState('fileWithPath', formState);
      alert(error?.message ?? '不明なエラーです');
      return;
    }

    const newFileList = files.map((file) => ({
      file: file,
      name: file.name,
      hasUploaded: false,
      relativePath: file.relativePath || file.webkitRelativePath,
      progress: 0,
    }));

    setFileList((prev) => [...prev, ...newFileList]);
  };

  const handleRemoveFile = (index: number) => {
    setFileList((prev) => prev.toSpliced(index, 1));
  };

  const uploadFiles = async (propertyId: string) => {
    try {
      await Promise.all(
        fileList.map(async (file, index) => {
          const sas = await documentUploadService.getUploadUrl(propertyId);
          if (sas) {
            await documentUploadService.uploadFiles(sas, file, (percent) => {
              setFileList((prev) => {
                const newFileList = [...prev];
                newFileList[index] = {
                  ...newFileList[index],
                  progress: percent,
                  hasUploaded: percent === 100,
                };
                return newFileList;
              });
            });
          }
        })
      );
    } catch (error) {
      // TODO: エラーハンドリング
      console.log(error);
    }
  };

  return {
    handleOnChange,
    addFiles,
    handleRemoveFile,
    uploadFiles,
  };
};
