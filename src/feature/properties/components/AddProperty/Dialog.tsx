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
import { selectClasses } from '@mui/material/Select';
import type React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createProperty } from '@/feature/properties/services';
import type { AddPropertyFormData } from '@/feature/properties/types/properties';
import { useRegistrationComplete } from '../../hooks/useRegistrationComplete';
import { addPropertyFormSchema, type CreatePropertyRequest } from '../../types/schema';

interface AddPropertyDialogProps {
  open: boolean;
  onClose: () => void;
}

// TODO: バックエンドのデータを取得するようにする
const informationSourceOptions = [
  { value: 'DIRECT', label: '直接' },
  { value: 'DOMESTIC', label: '社内' },
  { value: 'INTERMEDIATION', label: '仲介' },
];

// TODO: バックエンドのユーザーAPIから取得するようにする
const staffOptions = [
  { value: '123e4567-e89b-12d3-a456-426614174000', label: '田中太郎' },
  { value: '456e7890-e89b-12d3-a456-426614174001', label: '佐藤花子' },
  { value: '789e0123-e89b-12d3-a456-426614174002', label: '山田一郎' },
  { value: '012e3456-e89b-12d3-a456-426614174003', label: '鈴木美咲' },
  { value: '345e6789-e89b-12d3-a456-426614174004', label: '高橋隆' },
];

export const AddPropertyDialog: React.FC<AddPropertyDialogProps> = ({ open, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);

  const { openDialog } = useRegistrationComplete();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<AddPropertyFormData>({
    resolver: zodResolver(addPropertyFormSchema),
    defaultValues: {
      propertyName: '',
      personInCharge: undefined,
      informationSourceRoute: undefined,
    },
  });

  const handleClickConfirm = async (data: AddPropertyFormData) => {
    setIsLoading(true);
    try {
      const requestData: CreatePropertyRequest = {
        name: data.propertyName,
        assignedTo: data.personInCharge || undefined,
        acquisitionRoute: data.informationSourceRoute,
      };

      const result = await createProperty(requestData);
      console.log('物件登録成功:', result);
      handleClose(); // 成功后关闭对话框
      openDialog(result.id);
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
      sx={(theme) => ({
        fontFamily: theme.typography.fontFamily,
      })}
    >
      <DialogTitle
        // TODO: 正しい書き方にする
        sx={(theme) => ({
          pb: 2,
          fontSize: '1.25rem',
          fontWeight: 'bold',
          borderBottom: `1px solid ${theme.palette.grey[300]}`,
        })}
      >
        新規物件登録
      </DialogTitle>

      <DialogContent
        sx={(theme) => ({
          '&.MuiDialogContent-root': {
            paddingTop: `${theme.spacing(2.5)}`,
          },
        })}
      >
        <Stack spacing={3}>
          <Stack spacing={1}>
            {/* TODO: mediumを正しい書き方にする */}
            <Typography variant='body2' sx={(theme) => ({ fontWeight: 'medium', color: theme.palette.text.secondary })}>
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
            <Typography variant='body2' sx={(theme) => ({ fontWeight: 'medium', color: theme.palette.text.secondary })}>
              担当者名
            </Typography>
            <FormControl fullWidth>
              <Select
                {...register('personInCharge')}
                value={watchedValues.personInCharge || ''}
                displayEmpty
                size='medium'
                disabled={isLoading}
                error={!!errors.personInCharge}
                sx={(theme) => ({
                  [`& .${selectClasses.select}`]: {
                    color: watchedValues.personInCharge ? 'inherit' : theme.palette.text.disabled,
                  },
                })}
              >
                <MenuItem value='' disabled>
                  選択してください
                </MenuItem>
                {staffOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </Select>
              {errors.personInCharge && (
                <Typography variant='caption' color='error' sx={{ mt: 0.5, ml: 1.75 }}>
                  {errors.personInCharge.message}
                </Typography>
              )}
            </FormControl>
          </Stack>

          <Stack spacing={1}>
            {/* TODO: mediumを正しい書き方にする */}
            <Typography variant='body2' sx={(theme) => ({ fontWeight: 'medium', color: theme.palette.text.secondary })}>
              情報入手ルート
            </Typography>
            <FormControl fullWidth>
              <Select
                {...register('informationSourceRoute')}
                value={watchedValues.informationSourceRoute || ''}
                displayEmpty
                size='medium'
                disabled={isLoading}
                error={!!errors.informationSourceRoute}
                sx={(theme) => ({
                  [`& .${selectClasses.select}`]: {
                    color: watchedValues.informationSourceRoute ? 'inherit' : theme.palette.text.disabled,
                  },
                })}
              >
                <MenuItem value='' disabled>
                  選択してください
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
