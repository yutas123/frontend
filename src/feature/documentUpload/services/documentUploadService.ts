import { BlockBlobClient } from '@azure/storage-blob';
import { createHmac } from 'crypto';
import { client } from '@/shared/libs/api';
import type { UploadFile } from '../types/documentUpload';

/**
 * Mock用のフェイクアップロード関数
 * 進捗表示用
 */
const _fakeRequestUpload = async (file: UploadFile, onProgress: (percent: number) => void) => {
  console.log('Mock mode: Using _fakeRequestUpload for file:', file.file.name);

  return new Promise<void>((resolve, reject) => {
    let progress = 0;
    const interval = setInterval(
      () => {
        const increment = Math.random() * 15 + 5;
        progress += increment;

        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          console.log('Mock mode: Progress update - 100% for file:', file.file.name);
          onProgress(100);
          console.log('Mock mode: Upload completed for file:', file.file.name);
          resolve();
        } else {
          const roundedProgress = Math.round(progress);
          console.log('Mock mode: Progress update -', `${roundedProgress}% for file:`, file.file.name);
          onProgress(roundedProgress);
        }
      },
      200 + Math.random() * 300
    );

    setTimeout(() => {
      clearInterval(interval);
      reject(new Error('Mock upload timeout'));
    }, 10000);
  });
};

// 検証用URLにファイルアップロード時使用
// TODO: 関数ごと削除する
const _requestUploadTest = async (file: UploadFile) => {
  const accountName = 'streaiusertemplocal';
  const accountKey = 'lbRleAXZIXHpT9WELAmx2uq4szIM/R+JlANCb9lezm5Z81hFuf4JJSsO4/u+GeIVMnS4Zg0CMCW++AStv3QmhA==';
  const containerName = 'ct-real-estate-ai-user-temp-local';
  const blobName = encodeURIComponent(file.relativePath || file.file.name);

  const url = `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}`;
  const method = 'PUT';
  const now = new Date().toUTCString();
  const contentLength = file.file.size;
  const contentType = 'application/octet-stream';
  const xMsVersion = '2021-08-06';

  const headers = {
    'x-ms-date': now,
    'x-ms-version': xMsVersion,
    'x-ms-blob-type': 'BlockBlob',
    'Content-Length': contentLength,
    'Content-Type': contentType,
  };

  // Canonicalized Headers
  const canonicalizedHeaders =
    `x-ms-blob-type:${headers['x-ms-blob-type']}\n` +
    `x-ms-date:${headers['x-ms-date']}\n` +
    `x-ms-version:${headers['x-ms-version']}\n`;

  // Canonicalized Resource
  const canonicalizedResource = `/${accountName}/${containerName}/${blobName}`;

  // String to Sign
  const stringToSign = [
    method,
    '', // Content-Encoding
    '', // Content-Language
    contentLength,
    '', // Content-MD5
    contentType,
    '', // Date
    '', // If-Modified-Since
    '', // If-Match
    '', // If-None-Match
    '', // If-Unmodified-Since
    '', // Range
    canonicalizedHeaders + canonicalizedResource,
  ].join('\n');

  // Decode base64 accountKey
  const key = Buffer.from(accountKey, 'base64');

  // Create signature
  const signature = createHmac('sha256', key).update(stringToSign, 'utf8').digest('base64');

  const authorizationHeader = `SharedKey ${accountName}:${signature}`;

  // 最終的なリクエストヘッダー
  const requestHeaders = {
    Authorization: authorizationHeader,
    'x-ms-date': headers['x-ms-date'],
    'x-ms-version': headers['x-ms-version'],
    'x-ms-blob-type': headers['x-ms-blob-type'],
    'Content-Length': contentLength.toString(),
    'Content-Type': contentType,
  };

  return await fetch(url, {
    method: 'PUT',
    headers: requestHeaders,
    body: file.file,
  });
};

export class DocumentUploadService {
  async getUploadUrl(propertyId: string) {
    // if (process.env.NEXT_PUBLIC_USE_MOCK === 'true') {
    //   return 'https://mock-upload-url.com/test';
    // }

    const response = await client.POST('/api/v1/qs/publishUploadUrl', {
      params: {
        header: {
          'x-user-id': 'c63053a7-c8ea-d0a7-c3f0-90dd5e883c4f', // TODO: ユーザーID 後で然るべきものに変更する
        },
      },
      body: {
        propertyId: propertyId,
      },
    });

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data;
  }

  async uploadFiles(
    sas: { uploadUrl: string; sas: string },
    file: UploadFile,
    onProgress: (percent: number) => void
  ): Promise<void> {
    try {
      const blobName = encodeURIComponent(file.relativePath || file.file.name);
      const blockBlobClient = new BlockBlobClient(`${sas.uploadUrl}/${blobName}?${sas.sas}`);

      console.log('blobName', blobName);
      console.log(`${sas.uploadUrl}/${blobName}/${sas.sas}`);

      // 検証用のURLだと動かない
      await blockBlobClient.uploadData(file.file, {
        blobHTTPHeaders: { blobContentType: file.file.type },
        onProgress: (progress) => {
          const percent = Math.round((progress.loadedBytes / file.file.size) * 100);
          onProgress(percent);
        },
      });
    } catch (error) {
      // TODO: エラーハンドリング
      console.error('Upload error:', error);
    }
  }

  // async uploadFiles(sasUrl: string, file: UploadFile, onProgress: (percent: number) => void): Promise<void> {
  //   console.log(sasUrl);
  //   try {
  //     const blobName = encodeURIComponent(file.relativePath || file.file.name);
  //     const blockBlobClient = new BlockBlobClient(sasUrl + blobName);

  //     console.log('blobName', blobName);
  //     console.log('sasUrl + blobName', sasUrl + blobName);

  //     // 検証用のURLだと動かない
  //     await blockBlobClient.uploadData(file.file, {
  //       blobHTTPHeaders: { blobContentType: file.file.type },
  //       onProgress: (progress) => {
  //         const percent = Math.round((progress.loadedBytes / file.file.size) * 100);
  //         onProgress(percent);
  //       },
  //     });
  //   } catch (error) {
  //     // TODO: エラーハンドリング
  //     console.error('Upload error:', error);
  //   }
  // }
}

export const documentUploadService = new DocumentUploadService();
