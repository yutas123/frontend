import { Button, Checkbox, FormControlLabel, FormGroup, Stack, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import type { SearchPropertiesQuery } from '@/feature/properties/types/properties';
import { KeywordInput } from '@/modules/common/KeywordInput';
import NarrowDownDrawer from '@/shared/ui/NarrowDownDrawer';

interface SideBarProps {
  isOpen: boolean;
  onToggle: () => void;
  onSearch: (query: SearchPropertiesQuery) => void;
  isLoading: boolean;
  currentQuery?: SearchPropertiesQuery;
}

export const SideBar = ({ isOpen, onToggle, onSearch, isLoading, currentQuery = {} }: SideBarProps) => {
  const [startDate, setStartDate] = useState<Dayjs | null>(
    currentQuery.evaluationStartFrom ? dayjs(currentQuery.evaluationStartFrom) : null
  );
  const [endDate, setEndDate] = useState<Dayjs | null>(
    currentQuery.evaluationStartTo ? dayjs(currentQuery.evaluationStartTo) : null
  );
  const [purchaseStartDate, setPurchaseStartDate] = useState<Dayjs | null>(
    currentQuery.purchaseDateFrom ? dayjs(currentQuery.purchaseDateFrom) : null
  );
  const [purchaseEndDate, setPurchaseEndDate] = useState<Dayjs | null>(
    currentQuery.purchaseDateTo ? dayjs(currentQuery.purchaseDateTo) : null
  );

  //TODO: 主要用途一元化
  const [mainUsage, setMainUsage] = useState<string[]>(currentQuery.mainUsage || []);

  //TODO: 情報入手ルート一元化
  const [acquisitionRoute, setAcquisitionRoute] = useState<('DIRECT' | 'DOMESTIC' | 'INTERMEDIATION')[]>(
    currentQuery.acquisitionRoute || []
  );

  //TODO: ステータス一元化
  const [status, setStatus] = useState<('HOLDING' | 'PENDING' | 'SOLD' | 'DROP')[]>(currentQuery.status || []);

  //TODO: ドロップ理由一元化
  const [dropReason, setDropReason] = useState<('PRICE' | 'LOCATION' | 'COMPETITION' | 'OTHER')[]>(
    currentQuery.dropReason || []
  );

  //TODO: その他の項目一元化
  const [others, setOthers] = useState<string[]>(currentQuery.others || []);

  useEffect(() => {
    setStartDate(currentQuery.evaluationStartFrom ? dayjs(currentQuery.evaluationStartFrom) : null);
    setEndDate(currentQuery.evaluationStartTo ? dayjs(currentQuery.evaluationStartTo) : null);
    setPurchaseStartDate(currentQuery.purchaseDateFrom ? dayjs(currentQuery.purchaseDateFrom) : null);
    setPurchaseEndDate(currentQuery.purchaseDateTo ? dayjs(currentQuery.purchaseDateTo) : null);
    setMainUsage(currentQuery.mainUsage || []);
    setAcquisitionRoute(currentQuery.acquisitionRoute || []);
    setStatus(currentQuery.status || []);
    setDropReason(currentQuery.dropReason || []);
    setOthers(currentQuery.others || []);
  }, [currentQuery]);

  const handleMainUsageChange = (value: string, checked: boolean) => {
    if (checked) {
      setMainUsage((prev) => [...prev, value]);
    } else {
      setMainUsage((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleAcquisitionRouteChange = (value: 'DIRECT' | 'DOMESTIC' | 'INTERMEDIATION', checked: boolean) => {
    if (checked) {
      setAcquisitionRoute((prev) => [...prev, value]);
    } else {
      setAcquisitionRoute((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleStatusChange = (value: 'HOLDING' | 'PENDING' | 'SOLD' | 'DROP', checked: boolean) => {
    if (checked) {
      setStatus((prev) => [...prev, value]);
    } else {
      setStatus((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleDropReasonChange = (value: 'PRICE' | 'LOCATION' | 'COMPETITION' | 'OTHER', checked: boolean) => {
    if (checked) {
      setDropReason((prev) => [...prev, value]);
    } else {
      setDropReason((prev) => prev.filter((item) => item !== value));
    }
  };

  const handleAddOther = (keyword: string) => {
    setOthers((prev) => [...prev, keyword]);
  };

  const handleRemoveOther = (keyword: string) => {
    setOthers((prev) => prev.filter((item) => item !== keyword));
  };

  const handleSearchProperties = () => {
    const query: SearchPropertiesQuery = {
      mainUsage: mainUsage.length > 0 ? mainUsage : undefined,
      acquisitionRoute: acquisitionRoute.length > 0 ? acquisitionRoute : undefined,
      status: status.length > 0 ? status : undefined,
      dropReason: dropReason.length > 0 ? dropReason : undefined,
      evaluationStartFrom: startDate?.format('YYYY-MM-DD'),
      evaluationStartTo: endDate?.format('YYYY-MM-DD'),
      purchaseDateFrom: purchaseStartDate?.format('YYYY-MM-DD'),
      purchaseDateTo: purchaseEndDate?.format('YYYY-MM-DD'),
      others: others.length > 0 ? others : undefined,
    };

    const cleanQuery = Object.fromEntries(Object.entries(query).filter(([_, value]) => value !== undefined));

    onSearch(cleanQuery);
  };

  const handleClear = () => {
    setStartDate(null);
    setEndDate(null);
    setPurchaseStartDate(null);
    setPurchaseEndDate(null);
    setMainUsage([]);
    setAcquisitionRoute([]);
    setStatus([]);
    setDropReason([]);
    setOthers([]);
    // onSearch({});
  };

  return (
    <NarrowDownDrawer
      title='絞り込み検索'
      items={[
        {
          label: '主要用途',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('住宅')}
                    onChange={(e) => handleMainUsageChange('住宅', e.target.checked)}
                  />
                }
                label='住宅'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('事務所')}
                    onChange={(e) => handleMainUsageChange('事務所', e.target.checked)}
                  />
                }
                label='事務所'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('物流')}
                    onChange={(e) => handleMainUsageChange('物流', e.target.checked)}
                  />
                }
                label='物流'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('商業')}
                    onChange={(e) => handleMainUsageChange('商業', e.target.checked)}
                  />
                }
                label='商業'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('ホテル・旅館')}
                    onChange={(e) => handleMainUsageChange('ホテル・旅館', e.target.checked)}
                  />
                }
                label='ホテル・旅館'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('公共施設')}
                    onChange={(e) => handleMainUsageChange('公共施設', e.target.checked)}
                  />
                }
                label='公共施設'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('複合')}
                    onChange={(e) => handleMainUsageChange('複合', e.target.checked)}
                  />
                }
                label='複合'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={mainUsage.includes('その他')}
                    onChange={(e) => handleMainUsageChange('その他', e.target.checked)}
                  />
                }
                label='その他'
              />
            </FormGroup>
          ),
        },
        {
          label: '情報入手ルート',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={acquisitionRoute.includes('DIRECT')}
                    onChange={(e) => handleAcquisitionRouteChange('DIRECT', e.target.checked)}
                  />
                }
                label='直接'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={acquisitionRoute.includes('DOMESTIC')}
                    onChange={(e) => handleAcquisitionRouteChange('DOMESTIC', e.target.checked)}
                  />
                }
                label='社内'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={acquisitionRoute.includes('INTERMEDIATION')}
                    onChange={(e) => handleAcquisitionRouteChange('INTERMEDIATION', e.target.checked)}
                  />
                }
                label='仲介'
              />
            </FormGroup>
          ),
        },
        {
          label: 'ステータス',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={status.includes('HOLDING')}
                    onChange={(e) => handleStatusChange('HOLDING', e.target.checked)}
                  />
                }
                label='保有中'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={status.includes('PENDING')}
                    onChange={(e) => handleStatusChange('PENDING', e.target.checked)}
                  />
                }
                label='検討中'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={status.includes('DROP')}
                    onChange={(e) => handleStatusChange('DROP', e.target.checked)}
                  />
                }
                label='検討断念'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={status.includes('SOLD')}
                    onChange={(e) => handleStatusChange('SOLD', e.target.checked)}
                  />
                }
                label='売却済'
              />
            </FormGroup>
          ),
        },
        {
          label: 'ドロップ理由',
          children: (
            <FormGroup sx={{ color: 'common.white' }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dropReason.includes('PRICE')}
                    onChange={(e) => handleDropReasonChange('PRICE', e.target.checked)}
                  />
                }
                label='価格'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dropReason.includes('LOCATION')}
                    onChange={(e) => handleDropReasonChange('LOCATION', e.target.checked)}
                  />
                }
                label='立地'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dropReason.includes('COMPETITION')}
                    onChange={(e) => handleDropReasonChange('COMPETITION', e.target.checked)}
                  />
                }
                label='他決'
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={dropReason.includes('OTHER')}
                    onChange={(e) => handleDropReasonChange('OTHER', e.target.checked)}
                  />
                }
                label='その他'
              />
            </FormGroup>
          ),
        },
        {
          label: '検討開始日',
          children: (
            <Stack spacing={0.5} direction='row' sx={{ color: 'common.white', maxWidth: '100%' }}>
              <DatePicker
                label='YYY/M/D'
                value={startDate}
                onChange={(newValue) => {
                  setStartDate(newValue);
                }}
              />
              <Typography variant='body_sm_regular'>~</Typography>
              <DatePicker
                label='YYY/M/D'
                value={endDate}
                onChange={(newValue) => {
                  setEndDate(newValue);
                }}
              />
            </Stack>
          ),
        },
        {
          label: '購入日',
          children: (
            <Stack spacing={0.5} direction='row' sx={{ color: 'common.white', maxWidth: '100%' }}>
              <DatePicker
                label='YYY/M/D'
                value={purchaseStartDate}
                onChange={(newValue) => {
                  setPurchaseStartDate(newValue);
                }}
              />
              <Typography variant='body_sm_regular'>~</Typography>
              <DatePicker
                label='YYY/M/D'
                value={purchaseEndDate}
                onChange={(newValue) => {
                  setPurchaseEndDate(newValue);
                }}
              />
            </Stack>
          ),
        },
        {
          label: 'その他の項目',
          children: (
            <KeywordInput
              keywords={others}
              onAddKeyword={handleAddOther}
              onRemoveKeyword={handleRemoveOther}
              placeholder='単語を入力してください'
              sx={{ color: 'common.white' }}
            />
          ),
        },
      ]}
      actions={
        <>
          <Stack bgcolor='common.white' borderRadius={1} sx={{ color: 'common.white' }}>
            <Button variant='outlined' color='secondary' onClick={handleClear}>
              クリア
            </Button>
          </Stack>
          <Button
            variant='contained'
            color='primary'
            sx={{ flexGrow: 1, color: 'common.white' }}
            onClick={handleSearchProperties}
            loading={isLoading}
          >
            絞り込む
          </Button>
        </>
      }
      open={isOpen}
      onToggle={onToggle}
      sx={{
        color: 'common.white',
      }}
    />
  );
};
