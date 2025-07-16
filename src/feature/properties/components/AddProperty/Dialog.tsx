'use client';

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
import { useState } from 'react';

interface AddPropertyDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (data: FormData) => void;
}

interface FormData {
  propertyName: string;
  personInCharge: string;
  informationSourceRoute: string;
}

interface ValidationErrors {
  propertyName?: string;
}

const informationSourceOptions = [
  { value: 'route1', label: 'ルートA' },
  { value: 'route2', label: 'ルートB' },
  { value: 'route3', label: 'ルートC' },
];

export const AddPropertyDialog: React.FC<AddPropertyDialogProps> = ({ open, onClose, onConfirm }) => {
  const [formData, setFormData] = useState<FormData>({
    propertyName: '',
    personInCharge: '',
    informationSourceRoute: '',
  });

  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === 'propertyName' && value.trim() !== '') {
      setErrors((prev) => ({ ...prev, propertyName: undefined }));
    }
  };

  const handleConfirm = () => {
    const newErrors: ValidationErrors = {};

    if (!formData.propertyName.trim()) {
      newErrors.propertyName = '物件名は必須です';
    }

    if (formData.propertyName.trim() === '三井物産ダミー駅前ファーストビルディング') {
      newErrors.propertyName = '既に登録済みの物件名です';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onConfirm(formData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      propertyName: '',
      personInCharge: '',
      informationSourceRoute: '',
    });
    setErrors({});
    onClose();
  };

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
              value={formData.propertyName}
              onChange={(e) => handleChange('propertyName', e.target.value)}
              error={!!errors.propertyName}
              helperText={errors.propertyName}
              size='medium'
            />
          </Stack>

          <Stack spacing={1}>
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              担当者名
            </Typography>
            <TextField
              fullWidth
              placeholder='入力してください'
              value={formData.personInCharge}
              onChange={(e) => handleChange('personInCharge', e.target.value)}
              size='medium'
            />
          </Stack>

          <Stack spacing={1}>
            <Typography variant='body2' sx={{ fontWeight: 'medium' }}>
              情報入手ルート
            </Typography>
            <FormControl fullWidth>
              <Select
                value={formData.informationSourceRoute}
                onChange={(e) => handleChange('informationSourceRoute', e.target.value)}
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
          <Button variant='contained' onClick={handleConfirm} sx={{ minWidth: 100 }}>
            決定
          </Button>
        </Stack>
      </DialogActions>
    </Dialog>
  );
};
