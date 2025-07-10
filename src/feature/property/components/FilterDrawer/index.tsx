'use client';

import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  TextField,
  Chip,
  Divider,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import type { FilterDrawerProps, PropertyFilter } from '../../types/property';

const PRIMARY_USES = ['住宅', '事務所', '物流', '商業', 'ホテル・旅館', '公共施設', '複合', 'その他'];
const INFORMATION_SOURCES = ['直接', '社内', '紹介'];
const STATUSES = ['保有中', '検討中', '検討断念', '売却済'];
const DROP_REASONS = ['価格', '立地', '他決', 'その他'];

export function FilterDrawer({ 
  open, 
  onClose, 
  onApplyFilter, 
  onClearFilter,
  currentFilter 
}: FilterDrawerProps) {
  const [localFilter, setLocalFilter] = useState<PropertyFilter>(currentFilter);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    setLocalFilter(currentFilter);
  }, [currentFilter]);

  const handleCheckboxChange = (
    key: keyof PropertyFilter,
    value: string,
    checked: boolean
  ) => {
    setLocalFilter(prev => {
      const currentArray = (prev[key] as string[]) || [];
      const newArray = checked
        ? [...currentArray, value]
        : currentArray.filter(item => item !== value);
      
      return { ...prev, [key]: newArray };
    });
  };

  const handleDateChange = (field: keyof PropertyFilter, value: string) => {
    setLocalFilter(prev => ({ ...prev, [field]: value }));
  };

  const handleTagAdd = (tag: string) => {
    if (tag && !localFilter.tags?.includes(tag)) {
      setLocalFilter(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tag]
      }));
    }
    setTagInput('');
  };

  const handleTagRemove = (tagToRemove: string) => {
    setLocalFilter(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove) || []
    }));
  };

  const handleApply = () => {
    onApplyFilter(localFilter);
  };

  const handleClear = () => {
    setLocalFilter({});
    onClearFilter();
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 300,
          bgcolor: 'grey.900',
          color: 'white',
          p: 2,
        }
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ color: 'white' }}>
          絞り込み
        </Typography>
        <IconButton onClick={onClose} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ maxHeight: 'calc(100vh - 150px)', overflowY: 'auto' }}>
        {/* 主要用途 */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            主要用途
          </Typography>
          <FormGroup>
            {PRIMARY_USES.map(use => (
              <FormControlLabel
                key={use}
                control={
                  <Checkbox
                    checked={localFilter.primaryUses?.includes(use) || false}
                    onChange={(e) => handleCheckboxChange('primaryUses', use, e.target.checked)}
                    sx={{ color: 'white', '&.Mui-checked': { color: 'primary.main' } }}
                  />
                }
                label={use}
                sx={{ color: 'white' }}
              />
            ))}
          </FormGroup>
        </Box>

        <Divider sx={{ bgcolor: 'grey.700', my: 2 }} />

        {/* 情報入手ルート */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            情報入手ルート
          </Typography>
          <FormGroup>
            {INFORMATION_SOURCES.map(source => (
              <FormControlLabel
                key={source}
                control={
                  <Checkbox
                    checked={localFilter.informationSources?.includes(source) || false}
                    onChange={(e) => handleCheckboxChange('informationSources', source, e.target.checked)}
                    sx={{ color: 'white', '&.Mui-checked': { color: 'primary.main' } }}
                  />
                }
                label={source}
                sx={{ color: 'white' }}
              />
            ))}
          </FormGroup>
        </Box>

        <Divider sx={{ bgcolor: 'grey.700', my: 2 }} />

        {/* ステータス */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            ステータス
          </Typography>
          <FormGroup>
            {STATUSES.map(status => (
              <FormControlLabel
                key={status}
                control={
                  <Checkbox
                    checked={localFilter.statuses?.includes(status as any) || false}
                    onChange={(e) => handleCheckboxChange('statuses', status, e.target.checked)}
                    sx={{ color: 'white', '&.Mui-checked': { color: 'primary.main' } }}
                  />
                }
                label={status}
                sx={{ color: 'white' }}
              />
            ))}
          </FormGroup>
        </Box>

        <Divider sx={{ bgcolor: 'grey.700', my: 2 }} />

        {/* ドロップ理由 */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            ドロップ理由
          </Typography>
          <FormGroup>
            {DROP_REASONS.map(reason => (
              <FormControlLabel
                key={reason}
                control={
                  <Checkbox
                    checked={localFilter.dropReasons?.includes(reason) || false}
                    onChange={(e) => handleCheckboxChange('dropReasons', reason, e.target.checked)}
                    sx={{ color: 'white', '&.Mui-checked': { color: 'primary.main' } }}
                  />
                }
                label={reason}
                sx={{ color: 'white' }}
              />
            ))}
          </FormGroup>
        </Box>

        <Divider sx={{ bgcolor: 'grey.700', my: 2 }} />

        {/* 検討開始日 */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            検討開始日
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column' }}>
            <TextField
              size="small"
              placeholder="YYYY/M/D"
              value={localFilter.studyStartDateFrom || ''}
              onChange={(e) => handleDateChange('studyStartDateFrom', e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'grey.600' },
                  '&:hover fieldset': { borderColor: 'grey.500' },
                  '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'grey.400' },
              }}
            />
            <TextField
              size="small"
              placeholder="YYYY/M/D"
              value={localFilter.studyStartDateTo || ''}
              onChange={(e) => handleDateChange('studyStartDateTo', e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'grey.600' },
                  '&:hover fieldset': { borderColor: 'grey.500' },
                  '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'grey.400' },
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ bgcolor: 'grey.700', my: 2 }} />

        {/* 購入日 */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            購入日
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, flexDirection: 'column' }}>
            <TextField
              size="small"
              placeholder="YYYY/M/D"
              value={localFilter.purchaseDateFrom || ''}
              onChange={(e) => handleDateChange('purchaseDateFrom', e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'grey.600' },
                  '&:hover fieldset': { borderColor: 'grey.500' },
                  '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'grey.400' },
              }}
            />
            <TextField
              size="small"
              placeholder="YYYY/M/D"
              value={localFilter.purchaseDateTo || ''}
              onChange={(e) => handleDateChange('purchaseDateTo', e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'grey.600' },
                  '&:hover fieldset': { borderColor: 'grey.500' },
                  '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'grey.400' },
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ bgcolor: 'grey.700', my: 2 }} />

        {/* その他の項目 */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ mb: 1, color: 'white' }}>
            その他の項目
          </Typography>
          <TextField
            size="small"
            placeholder="項目を入力してください"
            value={localFilter.otherItems || ''}
            onChange={(e) => handleDateChange('otherItems', e.target.value)}
            fullWidth
            sx={{
              '& .MuiOutlinedInput-root': {
                color: 'white',
                '& fieldset': { borderColor: 'grey.600' },
                '&:hover fieldset': { borderColor: 'grey.500' },
                '&.Mui-focused fieldset': { borderColor: 'primary.main' },
              },
              '& .MuiInputBase-input::placeholder': { color: 'grey.400' },
            }}
          />
        </Box>

        {/* タグ */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
            {localFilter.tags?.map(tag => (
              <Chip
                key={tag}
                label={tag}
                onDelete={() => handleTagRemove(tag)}
                size="small"
                variant="outlined"
                sx={{ color: 'white', borderColor: 'grey.600' }}
              />
            ))}
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <TextField
              size="small"
              placeholder="タグを追加"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleTagAdd(tagInput);
                }
              }}
              sx={{
                flex: 1,
                '& .MuiOutlinedInput-root': {
                  color: 'white',
                  '& fieldset': { borderColor: 'grey.600' },
                  '&:hover fieldset': { borderColor: 'grey.500' },
                  '&.Mui-focused fieldset': { borderColor: 'primary.main' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'grey.400' },
              }}
            />
            <Button
              variant="outlined"
              size="small"
              onClick={() => handleTagAdd(tagInput)}
              sx={{ color: 'white', borderColor: 'grey.600' }}
            >
              追加
            </Button>
          </Box>
        </Box>
      </Box>

      {/* ボタン */}
      <Box sx={{ display: 'flex', gap: 1, mt: 'auto', pt: 2 }}>
        <Button
          variant="outlined"
          onClick={handleClear}
          sx={{ flex: 1, color: 'white', borderColor: 'grey.600' }}
        >
          クリア
        </Button>
        <Button
          variant="contained"
          onClick={handleApply}
          sx={{ flex: 1 }}
        >
          絞り込む
        </Button>
      </Box>
    </Drawer>
  );
}