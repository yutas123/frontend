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

  // --- local filter state ---
  const [createdAtFrom, setCreatedAtFrom] = useState<Dayjs | null>(null);
  const [createdAtTo, setCreatedAtTo] = useState<Dayjs | null>(null);
  const [updatedAtFrom, setUpdatedAtFrom] = useState<Dayjs | null>(null);
  const [updatedAtTo, setUpdatedAtTo] = useState<Dayjs | null>(null);
  const [_otherInput, setOtherInput] = useState('');
  const [otherItems, setOtherItems] = useState<string[]>([]);
  const [selectedBy, setSelectedBy] = useState<string[]>([]);

  // When drawer opens, seed from store.searchParams
  useEffect(() => {
    if (!isOpen) return;
    setCreatedAtFrom(searchParams?.createdAtFrom ? dayjs(searchParams.createdAtFrom) : null);
    +setCreatedAtTo(searchParams?.createdAtTo ? dayjs(searchParams.createdAtTo) : null);
    +setUpdatedAtFrom(searchParams?.updatedAtFrom ? dayjs(searchParams.updatedAtFrom) : null);
    +setUpdatedAtTo(searchParams?.updatedAtTo ? dayjs(searchParams.updatedAtTo) : null);
    setOtherItems(searchParams?.otherItems ?? []);
    setSelectedBy(searchParams?.updatedBy ?? []);
    setOtherInput('');
  }, [isOpen, searchParams]);

  // Build unique updatedBy options from API data
  const updateByOptions = useMemo(() => {
    const m = new Map<string, string>();
    documents.forEach((d) => {
      m.set(d.updatedById, d.updatedByName);
    });
    return Array.from(m.entries()).map(([id, name]) => ({ id, name }));
  }, [documents]);

  // handlers for “その他の項目”
  // const handleOtherKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
  //   if (e.key === 'Enter' && otherInput.trim()) {
  //     const v = otherInput.trim();
  //     if (!otherItems.includes(v)) setOtherItems((p) => [...p, v]);
  //     setOtherInput('');
  //     e.preventDefault();
  //   }
  // };
  // const handleDeleteOther = (val: string) => setOtherItems((p) => p.filter((x) => x !== val));

  const handleAddOther = (keyword: string) => {
    const trimmed = keyword.trim();
    if (trimmed && !otherItems.includes(trimmed)) {
      setOtherItems((prev) => [...prev, trimmed]);
    }
  };
  const handleRemoveOther = (keyword: string) => {
    setOtherItems((prev) => prev.filter((x) => x !== keyword));
  };

  // toggle each 更新者 checkbox
  const toggleBy = (id: string) => setSelectedBy((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // “絞り込む”: assemble params, call search(), close drawer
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

  // “クリア”: reset local inputs, re-search with defaults, close
  const handleClear = () => {
    setCreatedAtFrom(null);
    setCreatedAtTo(null);
    setUpdatedAtFrom(null);
    setUpdatedAtTo(null);
    setOtherItems([]);
    setSelectedBy([]);
    setOtherInput('');
    search({ propertyId, currentDirectory });
  };

  return (
    <NarrowDownDrawer
      title='絞り込み検索'
      open={isOpen}
      onToggle={onToggle}
      items={[
        {
          label: '登録日時',
          children: (
            <Stack spacing={0.5} direction='row' sx={{ color: 'common.white', maxWidth: '100%' }}>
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
            // <Stack direction='row' spacing={2}>
            //   <TextField
            //     value={createdAtFrom}
            //     onChange={(e: ChangeEvent<HTMLInputElement>) => setCreatedAtFrom(e.target.value)}
            //     placeholder='YYYY-M-D'
            //     size='small'
            //     fullWidth
            //   />
            //   <Typography>〜</Typography>
            //   <TextField
            //     value={createdAtTo}
            //     onChange={(e: ChangeEvent<HTMLInputElement>) => setCreatedAtTo(e.target.value)}
            //     placeholder='YYYY-M-D'
            //     size='small'
            //     fullWidth
            //   />
            // </Stack>
          ),
        },
        {
          label: '更新日時',
          children: (
            <Stack spacing={0.5} direction='row' sx={{ color: 'common.white', maxWidth: '100%' }}>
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
            // <Stack direction='row' spacing={2}>
            //   <TextField
            //     value={updatedAtFrom}
            //     onChange={(e: ChangeEvent<HTMLInputElement>) => setUpdatedAtFrom(e.target.value)}
            //     placeholder='YYYY-M-D'
            //     size='small'
            //     fullWidth
            //   />
            //   <Typography>〜</Typography>
            //   <TextField
            //     value={updatedAtTo}
            //     onChange={(e: ChangeEvent<HTMLInputElement>) => setUpdatedAtTo(e.target.value)}
            //     placeholder='YYYY-M-D'
            //     size='small'
            //     fullWidth
            //   />
            // </Stack>
          ),
        },
        {
          label: '更新者',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              {updateByOptions.map(({ id, name }) => (
                <FormControlLabel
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
          <Button variant='outlined' onClick={handleClear} disabled={isLoading}>
            クリア
          </Button>
          <Button variant='contained' onClick={handleSearch} disabled={isLoading} sx={{ flex: 1 }}>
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
