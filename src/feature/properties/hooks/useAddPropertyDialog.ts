import { useState } from 'react';
import type { AddPropertyFormData } from '@/feature/properties/schema/addProperty';
import { client } from '@/shared/libs/api';

export const useAddPropertyDialog = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => {
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
  };

  const handleConfirm = async (data: AddPropertyFormData) => {
    try {
      // フォームデータをAPI仕様に合わせて変換
      const requestBody = {
        name: data.propertyName,
        assignedTo: data.assignedTo || undefined,
        acquisitionRoute: data.informationSourceRoute as 'DIRECT' | 'DOMESTIC' | 'INTERMEDIATION' | undefined,
      };

      const { data: response, error } = await client.POST('/api/v1/properties', {
        params: {
          header: {
            'x-user-id': 'dummy-user-id',
            'x-tenant-id': 'dummy-tenant-id',
          },
        },
        body: requestBody,
      });

      if (error) {
        console.error('物件登録エラー:', error);
      } else {
        console.log('物件登録成功:', response);
        close();
      }
    } catch (error) {
      console.error('API呼び出しエラー:', error);
    }
  };

  return {
    isOpen,
    open,
    close,
    handleConfirm,
  };
};
