'use client';

import {
  inputBaseClasses,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import React from 'react';
import { usePropertyDetails } from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import type { PropertyDetailsResponse } from '@/feature/propertiesDetails/types/details';
import ReadOnly from '@/shared/ui/ReadOnly';
import SidePeak from '@/shared/ui/SidePeak';
import { getUserIdNameMappings } from '../services';

interface Option {
  value: string;
  label: string;
}

interface BasicInfoDrawerProps {
  open: boolean;
  mode: 'view' | 'edit' | null;
  onClose: () => void;
  onEdit: () => void;
  onCancelEdit: () => void;
  propertyId: string;
}

export interface FormDataType {
  propertyName: string;
  projectName: string;
  owner: string;
  remarks: string;
  source: string;
  status: string;
  dropReason: string;
  lastUpdated: string;
}

const optionsMap: Record<'source' | 'status' | 'dropReason', Option[]> = {
  source: [
    { value: 'DIRECT', label: '直接' },
    { value: 'DOMESTIC', label: '社内' },
    { value: 'INTERMEDIATION', label: '仲介' },
  ],
  status: [
    { value: 'HOLDING', label: '保有中' },
    { value: 'PENDING', label: '検討中' },
    { value: 'DROP', label: '検討断念' },
    { value: 'SOLD', label: '売却済' },
  ],
  dropReason: [
    { value: 'PRICE', label: '価格' },
    { value: 'LOCATION', label: '立地' },
    { value: 'COMPETITION', label: '他決' },
    { value: 'OTHER', label: 'その他' },
  ],
};

const mapApiDataToFormData = (apiData: PropertyDetailsResponse | null): FormDataType => {
  if (!apiData) {
    return {
      propertyName: '',
      projectName: '',
      owner: '',
      remarks: '',
      source: '',
      status: '',
      dropReason: '',
      lastUpdated: new Date().toISOString(),
    };
  }

  return {
    propertyName: apiData.name || '',
    projectName: '',
    owner: apiData.assignedTo || '',
    remarks: apiData.note || '',
    source: apiData.acquisitionRoute || '',
    status: apiData.status || '',
    dropReason: apiData.dropReason || '',
    lastUpdated: apiData.updatedAt || new Date().toISOString(),
  };
};

const mapFormDataToApiData = (formData: FormDataType) => {
  return {
    name: formData.propertyName,
    assignedTo: formData.owner || undefined,
    note: formData.remarks || undefined,
    acquisitionRoute: formData.source || undefined,
    status: formData.status || undefined,
    dropReason: formData.dropReason || undefined,
  };
};

export const BasicInfoDrawer: React.FC<BasicInfoDrawerProps> = ({
  open,
  mode,
  onClose,
  onEdit,
  onCancelEdit,
  propertyId,
}) => {
  const { propertyDetails, update } = usePropertyDetails(propertyId);
  const [formData, setFormData] = React.useState<FormDataType>(mapApiDataToFormData(propertyDetails));
  const [propertyNameError, setPropertyNameError] = React.useState(false);
  const [isSaving, setIsSaving] = React.useState(false);
  const [ownerOptions, setOwnerOptions] = React.useState<Option[]>([]);

  const isEdit = mode === 'edit';

  React.useEffect(() => {
    setFormData(mapApiDataToFormData(propertyDetails));
  }, [propertyDetails]);

  React.useEffect(() => {
    const fetchOwners = async () => {
      try {
        const users = await getUserIdNameMappings();
        const options = users.map((user: { id: string; name: string }) => ({
          value: user.id,
          label: user.name,
        }));
        setOwnerOptions(options);
      } catch (error) {
        console.error('ユーザー一覧の取得に失敗しました:', error);
      }
    };

    fetchOwners();
  }, []);

  const handleChange = (field: keyof FormDataType, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === 'propertyName' && value !== '') {
      setPropertyNameError(false);
    }
  };

  const handleSave = async () => {
    if (formData.propertyName.trim() === '') {
      setPropertyNameError(true);
      return;
    }

    setIsSaving(true);
    try {
      const updateData = mapFormDataToApiData({
        ...formData,
        lastUpdated: new Date().toISOString(),
      });

      await update(updateData, '基本情報');
      onCancelEdit();
    } catch (error) {
      console.error('保存に失敗しました:', error);
    } finally {
      setIsSaving(false);
    }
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

  const getSelectOptions = (fieldId: string): Option[] => {
    if (fieldId === 'owner') return ownerOptions;
    return optionsMap[fieldId as keyof typeof optionsMap];
  };

  const getLabel = (type: string, value: string): string => {
    const options = type === 'owner' ? ownerOptions : optionsMap[type as keyof typeof optionsMap];
    return options.find((o) => o.value === value)?.label || '';
  };

  return (
    <SidePeak
      title='物件基本情報'
      isOpen={open}
      onClose={onClose}
      onAction={isEdit ? handleSave : undefined}
      actionLabel={isEdit ? '保存' : undefined}
      actionLoading={isSaving}
      onSecondaryAction={isEdit ? onCancelEdit : onEdit}
      secondaryActionLabel={isEdit ? 'キャンセル' : '編集'}
    >
      <Stack spacing={2} sx={{ width: '100%' }}>
        {!isEdit && (
          <Stack direction='row' spacing={1} alignItems='center'>
            <Typography variant='caption'>最終更新</Typography>
            <Typography>
              {formData.lastUpdated
                ? new Date(formData.lastUpdated).toLocaleString('ja-JP', {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  })
                : ''}
            </Typography>
          </Stack>
        )}

        {fields.map((field) => (
          <Stack key={field.id} spacing={0}>
            {isEdit ? (
              <>
                <Typography variant='caption'>
                  {field.id === 'propertyName' && <span style={{ color: 'red' }}>✴︎</span>}
                  {field.label}
                </Typography>
                {field.id === 'owner' || field.id === 'source' || field.id === 'status' || field.id === 'dropReason' ? (
                  <Select
                    size='small'
                    fullWidth
                    value={formData[field.id]}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    disabled={isSaving}
                  >
                    <MenuItem value=''>未選択</MenuItem>
                    {getSelectOptions(field.id).map((opt) => (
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
                    disabled={isSaving}
                  />
                )}
              </>
            ) : (
              <ReadOnly
                label={`${field.id === 'propertyName' ? '✴︎' : ''}${field.label}`}
                value={
                  field.id === 'owner' || field.id === 'source' || field.id === 'status' || field.id === 'dropReason'
                    ? getLabel(field.id, formData[field.id] as string)
                    : formData[field.id] || '—'
                }
                sx={{
                  [`& .${inputBaseClasses.disabled}`]: {
                    color: (theme) => theme.palette.text.primary,
                    fillColor: (theme) => theme.palette.text.primary,
                  },
                }}
              />
            )}
          </Stack>
        ))}
      </Stack>
    </SidePeak>
  );
};
