'use client';

import ClearIcon from '@mui/icons-material/Clear';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  dialogClasses,
  IconButton,
  MenuItem,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import { Stack } from '@mui/system';
import React from 'react';

interface Option {
  value: number;
  label: string;
}

interface BasicInfoDialogProps {
  open: boolean;
  mode: 'view' | 'edit' | null;
  onClose: () => void;
  onSave: (data: FormDataType) => void;
  onEdit: () => void;
  onCancelEdit: () => void;
  data: FormDataType;
}

interface FormDataType {
  propertyName: string;
  projectName: string;
  owner: string;
  remarks: string;
  source: number;
  status: number;
  dropReason: number;
  lastUpdated: string;
}

// TODO：APIからデータを取得
const optionsMap: Record<'source' | 'status' | 'dropReason', Option[]> = {
  source: [
    { value: 1, label: 'ルートA' },
    { value: 2, label: 'ルートB' },
    { value: 3, label: 'ルートC' },
  ],
  status: [
    { value: 1, label: '進行中' },
    { value: 2, label: '保留' },
    { value: 3, label: '完了' },
  ],
  dropReason: [
    { value: 1, label: 'コスト高' },
    { value: 2, label: '立地問題' },
    { value: 3, label: '競合勝利' },
  ],
};

export const BasicInfoDialog: React.FC<BasicInfoDialogProps> = ({
  open,
  mode,
  onClose,
  onSave,
  onEdit,
  onCancelEdit,
  data,
}) => {
  const [formData, setFormData] = React.useState<FormDataType>(data);
  const [propertyNameError, setPropertyNameError] = React.useState(false);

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

    // TODO：API送信処理を追加
  };

  const isEdit = mode === 'edit';

  // TODO：APIからデータを取得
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
    <Dialog open={open} sx={{ [`& .${dialogClasses.paper}`]: { width: 338, height: 680 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        物件基本情報
        {!isEdit && (
          <IconButton onClick={onClose}>
            <ClearIcon />
          </IconButton>
        )}
      </DialogTitle>

      <DialogContent dividers>
        <Stack spacing={0} sx={{ gap: '15px' }}>
          {!isEdit && (
            <Stack direction='row' spacing={1} alignItems='center'>
              <Typography variant='caption'>最終更新</Typography>
              <Typography>
                {new Date(data.lastUpdated).toLocaleString('ja-JP', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                })}
              </Typography>
              {/* TODO：更新者を追記 */}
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
      </DialogContent>

      <DialogActions sx={{ justifyContent: 'center', p: 1.5 }}>
        {isEdit ? (
          <Stack direction='row' spacing={2}>
            <Button variant='outlined' onClick={onCancelEdit}>
              キャンセル
            </Button>
            <Button variant='contained' onClick={handleSave}>
              保存
            </Button>
          </Stack>
        ) : (
          <Button variant='contained' onClick={onEdit}>
            編集
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};
