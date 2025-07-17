// TODO：feature/basicInfoDialogの中身を/propertiesDetailsに移動

'use client';

import { MenuItem, Select, Stack, TextField, Typography } from '@mui/material';
import React from 'react';
import SidePeak from '@/shared/ui/SidePeak';

interface Option {
  value: number;
  label: string;
}

interface BasicInfoDrawerProps {
  open: boolean;
  mode: 'view' | 'edit' | null;
  onClose: () => void;
  onSave: (data: FormDataType) => void;
  onEdit: () => void;
  onCancelEdit: () => void;
  data: FormDataType;
}

export interface FormDataType {
  propertyName: string;
  projectName: string;
  owner: string;
  remarks: string;
  source: number;
  status: number;
  dropReason: number;
  lastUpdated: string;
}

const optionsMap: Record<'source' | 'status' | 'dropReason', Option[]> = {
  source: [
    { value: 1, label: '直接' },
    { value: 2, label: '社内' },
    { value: 3, label: '仲介' },
  ],
  status: [
    { value: 1, label: '保有中' },
    { value: 2, label: '検討中' },
    { value: 3, label: '検討断念' },
    { value: 4, label: '売却済' },
  ],
  dropReason: [
    { value: 1, label: '価格' },
    { value: 2, label: '立地' },
    { value: 3, label: '他決' },
    { value: 4, label: 'その他' },
  ],
};

export const BasicInfoDrawer: React.FC<BasicInfoDrawerProps> = ({
  open,
  mode,
  onClose,
  onSave,
  onEdit,
  onCancelEdit,
  data,
}) => {

  // useBasicInfoXXXDialog()というhookを作成
  const [formData, setFormData] = React.useState<FormDataType>(data);
  const [propertyNameError, setPropertyNameError] = React.useState(false);
  const isEdit = mode === 'edit';

  React.useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleChange = (field: keyof FormDataType, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'propertyName' && value !== '') {
      setPropertyNameError(false);
    }
  };

  const handleSave = () => {
    if (formData.propertyName.trim() === '') {
      setPropertyNameError(true);
      return;
    }
    onSave({ ...formData, lastUpdated: new Date().toISOString() });
  };

  const fields = [
    { id: 'propertyName', label: '物件名' },
    { id: 'projectName', label: 'プロジェクト名' },
    { id: 'owner', label: '担当者' },
    { id: 'source', label: '情報入手ルート' },
    { id: 'status', label: 'ステータス' },
    { id: 'dropReason', label: 'ドロップ理由' },
    { id: 'remarks', label: '備考' },
  ] as const;

  const getLabel = (type: keyof typeof optionsMap, value: number) => {
    return optionsMap[type].find((o) => o.value === value)?.label || '';
  };

  return (
    <SidePeak
      title='物件基本情報'
      isOpen={open}
      onClose={onClose}
      onAction={isEdit ? handleSave : undefined}
      actionLabel={isEdit ? '保存' : undefined}
      onSecondaryAction={isEdit ? onCancelEdit : onEdit}
      secondaryActionLabel={isEdit ? 'キャンセル' : '編集'}
    >
      <Stack spacing={2} sx={{ width: '100%' }}>
        {!isEdit && (
          <Stack direction='row' spacing={1} alignItems='center'>
            <Typography variant='caption'>最終更新</Typography>
            <Typography>
              {new Date(data.lastUpdated).toLocaleString('ja-JP', {
                dateStyle: 'short',
                timeStyle: 'short',
              })}
            </Typography>
          </Stack>
        )}

        {fields.map((field) => (
          <Stack key={field.id} spacing={0}>
            <Typography variant='caption'>
              {field.id === 'propertyName' && <span style={{ color: 'red' }}>✴︎</span>}
              {field.label}
            </Typography>

            {isEdit ? (
              field.id === 'source' || field.id === 'status' || field.id === 'dropReason' ? (
                <Select
                  size='small'
                  fullWidth
                  value={String(formData[field.id])}
                  onChange={(e) => handleChange(field.id, Number(e.target.value))}
                >
                  <MenuItem value=''>未選択</MenuItem>
                  {optionsMap[field.id].map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
              ) : (
                <TextField
                  size='small'
                  fullWidth
                  multiline
                  value={formData[field.id] as string}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  error={field.id === 'propertyName' && propertyNameError}
                  helperText={field.id === 'propertyName' && propertyNameError ? '物件名は必須です' : ''}
                />
              )
            ) : (
              <Typography sx={{ ml: 1.5 }}>
                {field.id === 'source' || field.id === 'status' || field.id === 'dropReason'
                  ? getLabel(field.id, formData[field.id] as number)
                  : formData[field.id]}
              </Typography>
            )}
          </Stack>
        ))}
      </Stack>
    </SidePeak>
  );
};
