import type { FileWithPath } from 'react-dropzone';
import type z from 'zod';
import type { uploadFileSchema } from './schema';

export interface UploadFile {
  file: FileWithPath;
  name: string;
  hasUploaded: boolean;
  relativePath: string;
  progress: number;
}

export type UploadFileSchemaType = z.infer<typeof uploadFileSchema>;
