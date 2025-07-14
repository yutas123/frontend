'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Box,
  CircularProgress,
  FormControl,
  FormHelperText,
  FormLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import type React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useProperty } from '@/feature/properties/hooks/useProperty';
import type { PropertyRegistrationFormData } from '@/feature/properties/types/property';
import { INFORMATION_ROUTES, propertyRegistrationSchema } from '@/feature/properties/types/schema';

interface PropertyRegistrationProps {
  onSubmitSuccess?: () => void;
}

export const PropertyRegistration: React.FC<PropertyRegistrationProps> = ({ onSubmitSuccess }) => {
  const { registerProperty, isSubmitting } = useProperty();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PropertyRegistrationFormData>({
    resolver: zodResolver(propertyRegistrationSchema),
    defaultValues: {
      propertyName: '',
      personInCharge: '',
      informationRoute: 'direct',
    },
  });

  const onSubmit = async (data: PropertyRegistrationFormData) => {
    try {
      await registerProperty(data);
      reset();
      onSubmitSuccess?.();
    } catch (error) {
      console.error('物件登録失敗:', error);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant='h5' component='h2' gutterBottom sx={{ mb: 3 }}>
        新規物件登録
      </Typography>

      {/* {error && (
        <Alert severity='error' sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )} */}

      <form id='property-registration-form' onSubmit={handleSubmit(onSubmit)} noValidate>
        <Controller
          name='propertyName'
          control={control}
          render={({ field }) => (
            <Box sx={{ mb: 3 }}>
              <FormLabel required sx={{ display: 'block', mb: 1, fontWeight: 500 }}>
                物件名
              </FormLabel>
              <TextField
                {...field}
                fullWidth
                placeholder='入力してください'
                variant='outlined'
                size='medium'
                error={!!errors.propertyName}
                helperText={errors.propertyName?.message}
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: errors.propertyName ? '#fff' : '#f8f9fa',
                  },
                }}
              />
            </Box>
          )}
        />

        <Controller
          name='personInCharge'
          control={control}
          render={({ field }) => (
            <Box sx={{ mb: 3 }}>
              <FormLabel sx={{ display: 'block', mb: 1, fontWeight: 500 }}>担当者名</FormLabel>
              <TextField
                {...field}
                fullWidth
                placeholder='入力してください'
                variant='outlined'
                size='medium'
                error={!!errors.personInCharge}
                helperText={errors.personInCharge?.message}
                disabled={isSubmitting}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: errors.personInCharge ? '#fff' : '#f8f9fa',
                  },
                }}
              />
            </Box>
          )}
        />

        <Controller
          name='informationRoute'
          control={control}
          render={({ field }) => (
            <FormControl fullWidth sx={{ mb: 4 }} error={!!errors.informationRoute}>
              <FormLabel sx={{ display: 'block', mb: 1, fontWeight: 500 }}>情報入力ルート</FormLabel>
              <Select
                {...field}
                displayEmpty
                variant='outlined'
                size='medium'
                disabled={isSubmitting}
                sx={{
                  backgroundColor: errors.informationRoute ? '#fff' : '#f8f9fa',
                  '& .MuiSelect-select': {
                    color: field.value ? 'inherit' : '#999',
                  },
                }}
              >
                <MenuItem value='' disabled>
                  選択してください
                </MenuItem>
                {INFORMATION_ROUTES.map((route) => (
                  <MenuItem key={route.value} value={route.value}>
                    {route.label}
                  </MenuItem>
                ))}
              </Select>
              {errors.informationRoute && <FormHelperText>{errors.informationRoute.message}</FormHelperText>}
            </FormControl>
          )}
        />

        {isSubmitting && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
            <CircularProgress size={24} />
          </Box>
        )}
      </form>
    </Box>
  );
};
