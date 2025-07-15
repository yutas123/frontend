import type { FileWithPath } from 'react-dropzone';
import { z } from 'zod';

export type FileType =
  | 'image/png'
  | 'image/jpeg'
  | 'image/tiff'
  | 'application/pdf'
  | 'application/zip'
  | 'application/octet-stream';
export type FileExtention = '.png' | '.jpg' | '.jpeg' | '.tif' | '.pdf' | '.rvt' | '.zip';

const ACCEPT_MIME_TYPES: FileType[] = [
  'image/png',
  'image/jpeg',
  'image/tiff',
  'application/pdf',
  'application/zip',
  'application/octet-stream',
];
const ACCEPT_FILE_EXTENTIONS: FileExtention[] = ['.png', '.jpg', '.jpeg', '.tif', '.pdf', '.rvt', '.zip'];
const MAX_SINGLE_FILE_SIZE_GIB = 2;
const MAX_SINGLE_FILE_SIZE = 2 * 2 ** 31;
const MAX_FILES_SIZE_GIB = 20;
const MAX_FILES_SIZE = 20 * MAX_SINGLE_FILE_SIZE;
const _MAX_FILE_COUNT = 1000;

export const uploadFileField = {
  label: 'ファイル',
  type: ACCEPT_MIME_TYPES,
  extention: ACCEPT_FILE_EXTENTIONS,
  validate: z
    .custom<FileWithPath[]>()
    .transform((files) => (files instanceof FileList ? Array.from(files) : (files ?? [])))
    .refine((files) => files.every((file) => ACCEPT_MIME_TYPES.includes(file.type as FileType)), {
      message: 'ファイル形式は.png, .jpg, .jpeg, .tif, .pdf, .rvt, .zipで登録してください。',
    })
    .refine(
      (files) =>
        files.every((file) => {
          const extention = file.name.slice(file.name.lastIndexOf('.'));
          return (
            ACCEPT_FILE_EXTENTIONS.includes(extention as FileExtention) &&
            ACCEPT_MIME_TYPES.includes(file.type as FileType)
          );
        }),
      {
        message: 'ファイル形式は.png, .jpg, .jpeg, .tif, .pdf, .rvt, .zipで登録してください。',
      }
    )
    .refine((files) => files.every((file) => file.size <= MAX_SINGLE_FILE_SIZE), {
      message: `ファイル容量は${MAX_SINGLE_FILE_SIZE_GIB}GB以下で登録してください。`,
    })
    .refine((files) => files.reduce((acc, file) => acc + file.size, 0) <= MAX_FILES_SIZE, {
      message: `ファイルの合計容量は${MAX_FILES_SIZE_GIB}GB以下で登録してください。`,
    }),
};

export const uploadFileSchema = z.object({
  fileWithPath: uploadFileField.validate,
});
