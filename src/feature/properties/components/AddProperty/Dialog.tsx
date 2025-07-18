'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
<<<<<<< HEAD
import { type AddPropertyFormData, addPropertySchema } from '@/feature/properties/schema/addProperty';
import { getAcquisitionRouteOptions, getAssignedToOptions } from '@/shared/libs/api/utils/optionHelpers';
=======
import { createProperty } from '@/feature/properties/services';
import type { AddPropertyFormData, AddPropertyRequestBody } from '@/feature/properties/types/properties';
import { addPropertySchema } from '@/feature/properties/types/schema';
>>>>>>> develop/v0.2.0

interface AddPropertyDialogProps {
  open: boolean;
  onClose: () => void;
}

<<<<<<< HEAD
const informationSourceOptions = getAcquisitionRouteOptions();
const assignedToOptions = getAssignedToOptions();
=======
// TODO: バックエンドのデータを取得するようにする
const informationSourceOptions = [
  { value: 'DIRECT', label: '直接' },
  { value: 'DOMESTIC', label: '社内' },
  { value: 'INTERMEDIATION', label: '仲介' },
];

export const AddPropertyDialog: React.FC<AddPropertyDialogProps> = ({ open, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
>>>>>>> develop/v0.2.0

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<AddPropertyFormData>({
    resolver: zodResolver(addPropertySchema),
    defaultValues: {
      propertyName: '',
      assignedTo: '',
      informationSourceRoute: '',
    },
  });

  const handleClickConfirm = async (data: AddPropertyFormData) => {
    setIsLoading(true);
    try {
      const requestData: AddPropertyRequestBody = {
        name: data.propertyName,
        assignedTo: data.personInCharge || undefined,
        acquisitionRoute: data.informationSourceRoute as 'DIRECT' | 'DOMESTIC' | 'INTERMEDIATION' | undefined,
      };

      const result = await createProperty(requestData);
      console.log('物件登録成功:', result);
      handleClose(); // 成功后关闭对话框
    } catch (error) {
      console.error('物件登録エラー:', error);
      // TODO: エラー処理の実装（例：トーストメッセージ表示）
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    if (!isLoading) {
      reset();
      onClose();
    }
  };

  const watchedValues = watch();

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth='sm'
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: 2,
            padding: 2,
          },
        },
      }}
    >
      <DialogTitle
        // TODO: 正しい書き方にする
        sx={{
          pb: 2,
          fontSize: '1.25rem',
          fontWeight: 'bold',
        }}
      >
        新規物件登録
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3}>
          <Stack spacing={1}>
            {/* TODO: mediumを正しい書き方にする */}
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              <span style={{ color: 'red' }}>*</span> 物件名
            </Typography>
            <TextField
              fullWidth
              placeholder='入力してください'
              {...register('propertyName')}
              error={!!errors.propertyName}
              helperText={errors.propertyName?.message}
              size='medium'
              disabled={isLoading}
            />
          </Stack>

          <Stack spacing={1}>
            {/* TODO: mediumを正しい書き方にする */}
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              担当者名
            </Typography>
<<<<<<< HEAD
            <FormControl fullWidth>
              <Select
                {...register('assignedTo')}
                value={watchedValues.assignedTo}
                displayEmpty
                size='medium'
              >
                <MenuItem value=''>
                  <em>選択してください</em>
                </MenuItem>
                {assignedToOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
=======
            <TextField
              fullWidth
              placeholder='入力してください'
              {...register('personInCharge')}
              error={!!errors.personInCharge}
              helperText={errors.personInCharge?.message}
              size='medium'
              disabled={isLoading}
            />
>>>>>>> develop/v0.2.0
          </Stack>

          <Stack spacing={1}>
            {/* TODO: mediumを正しい書き方にする */}
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              情報入手ルート
            </Typography>
            <FormControl fullWidth>
              <Select
                {...register('informationSourceRoute')}
                value={watchedValues.informationSourceRoute}
                displayEmpty
                size='medium'
                disabled={isLoading}
              >
                <MenuItem value=''>
                  {/* TODO: emとはチェック */}
                  <em>選択してください</em>
                </MenuItem>
                {informationSourceOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          justifyContent: 'center',
          pt: 3,
          pb: 2,
        }}
      >
        <Stack direction='row' spacing={2}>
          <Button variant='outlined' onClick={handleClose} sx={{ minWidth: 100 }} disabled={isLoading}>
            キャンセル
          </Button>
          <Button
            variant='contained'
            onClick={handleSubmit(handleClickConfirm)}
            sx={{ minWidth: 100 }}
            disabled={isLoading}
            startIcon={isLoading ? <CircularProgress size={20} color='inherit' /> : undefined}
          >
            {isLoading ? '登録中' : '決定'}
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};
