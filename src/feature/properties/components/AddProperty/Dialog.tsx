'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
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
import { useForm } from 'react-hook-form';
import { type AddPropertyFormData, addPropertySchema } from '@/feature/properties/schema/addProperty';
import { getAcquisitionRouteOptions, getAssignedToOptions } from '@/shared/libs/api/utils/optionHelpers';

interface AddPropertyDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: AddPropertyFormData) => void;
}

const informationSourceOptions = getAcquisitionRouteOptions();
const assignedToOptions = getAssignedToOptions();

export const AddPropertyDialog: React.FC<AddPropertyDialogProps> = ({ open, onClose, onConfirm }) => {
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

  const onSubmit = (data: AddPropertyFormData) => {
    onConfirm(data);
    handleClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const watchedValues = watch();

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth='sm'
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          padding: 2,
        },
      }}
    >
      <DialogTitle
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
            />
          </Stack>

          <Stack spacing={1}>
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              担当者名
            </Typography>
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
          </Stack>

          <Stack spacing={1}>
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              情報入手ルート
            </Typography>
            <FormControl fullWidth>
              <Select
                {...register('informationSourceRoute')}
                value={watchedValues.informationSourceRoute}
                displayEmpty
                size='medium'
              >
                <MenuItem value=''>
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
          <Button variant='outlined' onClick={handleClose} sx={{ minWidth: 100 }}>
            キャンセル
          </Button>
          <Button variant='contained' onClick={handleSubmit(onSubmit)} sx={{ minWidth: 100 }}>
            決定
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};
