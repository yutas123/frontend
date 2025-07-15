import type { FileWithPath } from 'react-dropzone';

export interface SelectedFile {
  file: FileWithPath;
  name: string;
  hasUploaded: boolean;
  relativePath: string;
  progress: number;
}
