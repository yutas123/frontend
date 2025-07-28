'use client';

import { Button, FormControlLabel, FormGroup, Stack, Typography } from '@mui/material';
import dayjs, { type Dayjs } from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { KeywordInput } from '@/modules/common/KeywordInput';
import NarrowDownDrawer from '@/shared/ui/NarrowDownDrawer';
import Checkbox from '@/shared/ui/NarrowDownDrawer/Checbox';
import DatePicker from '@/shared/ui/NarrowDownDrawer/DatePicker';
import { useDocuments } from '../hooks/useDocuments';
import type { SearchDocumentsQuery } from '../types/documents';

interface SideBarProps {
  isOpen: boolean;
  onToggle: () => void;
  propertyId: string;
}

export const SideBar = ({ isOpen, onToggle, propertyId }: SideBarProps) => {
  const { documents, searchParams, search, isLoading, currentDirectory } = useDocuments();

  const [createdAtFrom, setCreatedAtFrom] = useState<Dayjs | null>(null);
  const [createdAtTo, setCreatedAtTo] = useState<Dayjs | null>(null);
  const [updatedAtFrom, setUpdatedAtFrom] = useState<Dayjs | null>(null);
  const [updatedAtTo, setUpdatedAtTo] = useState<Dayjs | null>(null);
  const [_otherInput, setOtherInput] = useState('');
  const [otherItems, setOtherItems] = useState<string[]>([]);
  const [selectedBy, setSelectedBy] = useState<string[]>([]);

  // 前回の絞り込み条件を取得
  useEffect(() => {
    if (!isOpen) return;
    setCreatedAtFrom(searchParams?.createdAtFrom ? dayjs(searchParams.createdAtFrom) : null);
    setCreatedAtTo(searchParams?.createdAtTo ? dayjs(searchParams.createdAtTo) : null);
    setUpdatedAtFrom(searchParams?.updatedAtFrom ? dayjs(searchParams.updatedAtFrom) : null);
    setUpdatedAtTo(searchParams?.updatedAtTo ? dayjs(searchParams.updatedAtTo) : null);
    setOtherItems(searchParams?.otherItems ?? []);
    setSelectedBy(searchParams?.updatedBy ?? []);
    setOtherInput('');
  }, [isOpen, searchParams]);

  // 更新者リスト
  const updateByOptions = useMemo(() => {
    const m = new Map<string, string>();
    documents.forEach((d) => {
      m.set(d.updatedById, d.updatedByName);
    });
    return Array.from(m.entries()).map(([id, name]) => ({ id, name }));
  }, [documents]);

  // その他の項目
  const handleAddOther = (keyword: string) => {
    const trimmed = keyword.trim();
    if (trimmed && !otherItems.includes(trimmed)) {
      setOtherItems((prev) => [...prev, trimmed]);
    }
  };
  const handleRemoveOther = (keyword: string) => {
    setOtherItems((prev) => prev.filter((x) => x !== keyword));
  };

  // 更新者のcheckbox操作
  const toggleBy = (id: string) => setSelectedBy((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // 絞り込む検索処理
  const handleSearch = () => {
    const params: SearchDocumentsQuery = {
      propertyId,
      currentDirectory,
      createdAtFrom: createdAtFrom ? createdAtFrom.toISOString() : undefined,
      createdAtTo: createdAtTo ? createdAtTo.toISOString() : undefined,
      updatedAtFrom: updatedAtFrom ? updatedAtFrom.toISOString() : undefined,
      updatedAtTo: updatedAtTo ? updatedAtTo.toISOString() : undefined,
      otherItems: otherItems.length ? otherItems : undefined,
      updatedBy: selectedBy.length ? selectedBy : undefined,
    };
    search(params);
    onToggle();
  };

  // クリア処理
  const handleClear = () => {
    setCreatedAtFrom(null);
    setCreatedAtTo(null);
    setUpdatedAtFrom(null);
    setUpdatedAtTo(null);
    setOtherItems([]);
    setSelectedBy([]);
    setOtherInput('');
  };

  return (
    <NarrowDownDrawer
      data-id-spec:DOC-01-01-D-1
      title='絞り込み検索'
      open={isOpen}
      onToggle={onToggle}
      items={[
        {
          label: '登録日時',
          children: (
            <Stack
              data-id-spec:DOC-01-01-D-2
              spacing={0.5}
              direction='row'
              sx={{ color: 'common.white', maxWidth: '100%' }}
            >
              <DatePicker
                value={createdAtFrom}
                onChange={(newValue) => {
                  setCreatedAtFrom(newValue);
                }}
              />
              <Typography variant='body_sm_regular'>~</Typography>
              <DatePicker
                value={createdAtTo}
                onChange={(newValue) => {
                  setCreatedAtTo(newValue);
                }}
              />
            </Stack>
          ),
        },
        {
          label: '更新日時',
          children: (
            <Stack
              data-id-spec:DOC-01-01-D-3
              spacing={0.5}
              direction='row'
              sx={{ color: 'common.white', maxWidth: '100%' }}
            >
              <DatePicker
                value={updatedAtFrom}
                onChange={(newValue) => {
                  setUpdatedAtFrom(newValue);
                }}
              />
              <Typography variant='body_sm_regular'>~</Typography>
              <DatePicker
                value={updatedAtTo}
                onChange={(newValue) => {
                  setUpdatedAtTo(newValue);
                }}
              />
            </Stack>
          ),
        },
        {
          label: '更新者',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              {updateByOptions.map(({ id, name }) => (
                <FormControlLabel
                  data-id-spec:DOC-01-01-D-4
                  key={id}
                  control={<Checkbox checked={selectedBy.includes(id)} onChange={() => toggleBy(id)} />}
                  label={name}
                />
              ))}
            </FormGroup>
          ),
        },
        {
          label: 'その他の項目',
          children: (
            <KeywordInput
              data-id-spec:DOC-01-01-D-5
              keywords={otherItems}
              onAddKeyword={handleAddOther}
              onRemoveKeyword={handleRemoveOther}
              placeholder='単語を入力してください'
              disabled={false}
              sx={{ color: 'common.white' }}
              size='small'
              fullWidth
            />
          ),
        },
      ]}
      actions={
        <Stack direction='row' spacing={1} sx={{ p: 1 }}>
          <Button data-id-spec:DOC-01-01-D-8 variant='outlined' onClick={handleClear} disabled={isLoading}>
            クリア
          </Button>
          <Button
            data-id-spec:DOC-01-01-D-9
            variant='contained'
            onClick={handleSearch}
            disabled={isLoading}
            sx={{ flex: 1 }}
          >
            絞り込む
          </Button>
        </Stack>
      }
      sx={{
        '& .narrow-down-button': {
          top: '72px',
        },
      }}
    />
  );
};
