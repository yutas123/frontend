'use client';

import { Box, Button, Checkbox, Chip, FormControlLabel, FormGroup, Stack, TextField, Typography } from '@mui/material';
import { type ChangeEvent, type KeyboardEvent, useEffect, useMemo, useState } from 'react';
import NarrowDownDrawer from '@/shared/ui/NarrowDownDrawer';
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
  const [createdAtFrom, setCreatedAtFrom] = useState('');
  const [createdAtTo, setCreatedAtTo] = useState('');
  const [updatedAtFrom, setUpdatedAtFrom] = useState('');
  const [updatedAtTo, setUpdatedAtTo] = useState('');
  const [otherInput, setOtherInput] = useState('');
  const [otherItems, setOtherItems] = useState<string[]>([]);
  const [selectedBy, setSelectedBy] = useState<string[]>([]);

  // When drawer opens, seed from store.searchParams
  useEffect(() => {
    if (!isOpen) return;
    setCreatedAtFrom(searchParams?.createdAtFrom ?? '');
    setCreatedAtTo(searchParams?.createdAtTo ?? '');
    setUpdatedAtFrom(searchParams?.updatedAtFrom ?? '');
    setUpdatedAtTo(searchParams?.updatedAtTo ?? '');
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
  const handleOtherKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && otherInput.trim()) {
      const v = otherInput.trim();
      if (!otherItems.includes(v)) setOtherItems((p) => [...p, v]);
      setOtherInput('');
      e.preventDefault();
    }
  };
  const handleDeleteOther = (val: string) => setOtherItems((p) => p.filter((x) => x !== val));

  // toggle each 更新者 checkbox
  const toggleBy = (id: string) => setSelectedBy((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // “絞り込む”: assemble params, call search(), close drawer
  const handleSearch = () => {
    const params: SearchDocumentsQuery = {
      propertyId,
      currentDirectory,
      createdAtFrom: createdAtFrom ? new Date(createdAtFrom).toISOString() : undefined,
      createdAtTo: createdAtTo ? new Date(createdAtTo).toISOString() : undefined,
      updatedAtFrom: updatedAtFrom ? new Date(updatedAtFrom).toISOString() : undefined,
      updatedAtTo: updatedAtTo ? new Date(updatedAtTo).toISOString() : undefined,
      otherItems: otherItems.length ? otherItems : undefined,
      updatedBy: selectedBy.length ? selectedBy : undefined,
    };
    search(params);
    onToggle();
  };

  // “クリア”: reset local inputs, re-search with defaults, close
  const handleClear = () => {
    setCreatedAtFrom('');
    setCreatedAtTo('');
    setUpdatedAtFrom('');
    setUpdatedAtTo('');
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
            <Stack direction='row' spacing={2}>
              <TextField
                value={createdAtFrom}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setCreatedAtFrom(e.target.value)}
                placeholder='YYYY-MM-DD'
                size='small'
                fullWidth
              />
              <Typography>〜</Typography>
              <TextField
                value={createdAtTo}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setCreatedAtTo(e.target.value)}
                placeholder='YYYY-MM-DD'
                size='small'
                fullWidth
              />
            </Stack>
          ),
        },
        {
          label: '更新日時',
          children: (
            <Stack direction='row' spacing={2}>
              <TextField
                value={updatedAtFrom}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setUpdatedAtFrom(e.target.value)}
                placeholder='YYYY-MM-DD'
                size='small'
                fullWidth
              />
              <Typography>〜</Typography>
              <TextField
                value={updatedAtTo}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setUpdatedAtTo(e.target.value)}
                placeholder='YYYY-MM-DD'
                size='small'
                fullWidth
              />
            </Stack>
          ),
        },
        {
          label: '更新者',
          children: (
            <FormGroup>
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
            <Box>
              <TextField
                value={otherInput}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setOtherInput(e.target.value)}
                onKeyDown={handleOtherKeyDown}
                placeholder='キーワードを入力して Enter'
                size='small'
                fullWidth
                sx={{ mb: 1 }}
              />
              <Stack direction='row' spacing={1} flexWrap='wrap'>
                {otherItems.map((item) => (
                  <Chip key={item} label={item} onDelete={() => handleDeleteOther(item)} size='small' />
                ))}
              </Stack>
            </Box>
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
    />
  );
};
