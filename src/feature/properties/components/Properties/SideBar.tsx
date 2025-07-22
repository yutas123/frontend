import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Checkbox, FormControlLabel, FormGroup, Stack, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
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


const dayjsSchema = z
  .custom<Dayjs>((val) => val === null || dayjs.isDayjs(val), {
    message: '無効な日付',
  })
  .nullable();

const sideBarSchema = z
  .object({
    startDate: dayjsSchema,
    endDate: dayjsSchema,
    purchaseStartDate: dayjsSchema,
    purchaseEndDate: dayjsSchema,
    mainUsage: z.array(z.string()),
    acquisitionRoute: z.array(z.enum(['DIRECT', 'DOMESTIC', 'INTERMEDIATION'])),
    status: z.array(z.enum(['HOLDING', 'PENDING', 'SOLD', 'DROP'])),
    dropReason: z.array(z.enum(['PRICE', 'LOCATION', 'COMPETITION', 'OTHER'])),
    others: z.array(z.string()),
  })
  .superRefine((data, ctx) => {
    // 検討開始日範囲
    if (data.startDate && data.endDate && data.startDate.isAfter(data.endDate)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '開始日は終了日より前を指定してください',
        path: ['endDate'],
      });
    }
    // 購入日範囲
    if (data.purchaseStartDate && data.purchaseEndDate && data.purchaseStartDate.isAfter(data.purchaseEndDate)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: '開始日は終了日より前を指定してください',
        path: ['purchaseEndDate'],
      });
    }
  });

export const SideBar = ({ isOpen, onToggle, onSearch, isLoading, currentQuery = {} }: SideBarProps) => {
  // ----------------- react-hook-form -----------------
  interface FormValues {
    startDate: Dayjs | null;
    endDate: Dayjs | null;
    purchaseStartDate: Dayjs | null;
    purchaseEndDate: Dayjs | null;
    mainUsage: string[];
    acquisitionRoute: ('DIRECT' | 'DOMESTIC' | 'INTERMEDIATION')[];
    status: ('HOLDING' | 'PENDING' | 'SOLD' | 'DROP')[];
    dropReason: ('PRICE' | 'LOCATION' | 'COMPETITION' | 'OTHER')[];
    others: string[];
  }

  const defaultValues: FormValues = {
    startDate: currentQuery.evaluationStartFrom ? dayjs(currentQuery.evaluationStartFrom) : null,
    endDate: currentQuery.evaluationStartTo ? dayjs(currentQuery.evaluationStartTo) : null,
    purchaseStartDate: currentQuery.purchaseDateFrom ? dayjs(currentQuery.purchaseDateFrom) : null,
    purchaseEndDate: currentQuery.purchaseDateTo ? dayjs(currentQuery.purchaseDateTo) : null,
    mainUsage: currentQuery.mainUsage || [],
    acquisitionRoute: currentQuery.acquisitionRoute || [],
    status: currentQuery.status || [],
    dropReason: currentQuery.dropReason || [],
    others: currentQuery.others || [],
  };

  const {
    control,
    watch,
    setValue,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(sideBarSchema),
    defaultValues,
  });

  // watch で現在値を取得
  const startDate = watch('startDate');
  const endDate = watch('endDate');
  const purchaseStartDate = watch('purchaseStartDate');
  const purchaseEndDate = watch('purchaseEndDate');
  const mainUsage = watch('mainUsage');
  const acquisitionRoute = watch('acquisitionRoute');
  const status = watch('status');
  const dropReason = watch('dropReason');
  // watch('others') 仅在必要时直接调用即可，无需额外変数

  // 外部から渡されたクエリが変わったらリセット
  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    reset(defaultValues);
  }, [currentQuery]);

  // react-hook-form でバリデーションを行うため、個別の useEffect は不要

  const handleMainUsageChange = (value: string, checked: boolean) => {
    const current = watch('mainUsage');
    if (checked) {
      setValue('mainUsage', [...current, value]);
    } else {
      setValue(
        'mainUsage',
        current.filter((item) => item !== value)
      );
    }
  };

  const handleAcquisitionRouteChange = (value: 'DIRECT' | 'DOMESTIC' | 'INTERMEDIATION', checked: boolean) => {
    const current = watch('acquisitionRoute');
    if (checked) {
      setValue('acquisitionRoute', [...current, value]);
    } else {
      setValue(
        'acquisitionRoute',
        current.filter((item) => item !== value)
      );
    }
  };

  const handleStatusChange = (value: 'HOLDING' | 'PENDING' | 'SOLD' | 'DROP', checked: boolean) => {
    const current = watch('status');
    if (checked) {
      setValue('status', [...current, value]);
    } else {
      setValue(
        'status',
        current.filter((item) => item !== value)
      );
    }
  };

  const handleDropReasonChange = (value: 'PRICE' | 'LOCATION' | 'COMPETITION' | 'OTHER', checked: boolean) => {
    const current = watch('dropReason');
    if (checked) {
      setValue('dropReason', [...current, value]);
    } else {
      setValue(
        'dropReason',
        current.filter((item) => item !== value)
      );
    }
  };

  // KeywordInput への追加／削除は Controller 内で直接処理しているため、補助関数は不要

  const onSubmit = (data: FormValues) => {
    const query: SearchPropertiesQuery = {
      mainUsage: data.mainUsage.length > 0 ? data.mainUsage : undefined,
      acquisitionRoute: data.acquisitionRoute.length > 0 ? data.acquisitionRoute : undefined,
      status: data.status.length > 0 ? data.status : undefined,
      dropReason: data.dropReason.length > 0 ? data.dropReason : undefined,
      evaluationStartFrom: data.startDate?.format('YYYY-MM-DD'),
      evaluationStartTo: data.endDate?.format('YYYY-MM-DD'),
      purchaseDateFrom: data.purchaseStartDate?.format('YYYY-MM-DD'),
      purchaseDateTo: data.purchaseEndDate?.format('YYYY-MM-DD'),
      others: data.others.length > 0 ? data.others : undefined,
    };

    const cleanQuery = Object.fromEntries(Object.entries(query).filter(([_, value]) => value !== undefined));

    onSearch(cleanQuery);
  };

  const handleClear = () => {
    reset({
      startDate: null,
      endDate: null,
      purchaseStartDate: null,
      purchaseEndDate: null,
      mainUsage: [],
      acquisitionRoute: [],
      status: [],
      dropReason: [],
      others: [],
    });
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
            <Stack spacing={0.5} sx={{ color: 'common.white', maxWidth: '100%' }}>
              <Stack spacing={0.5} direction='row'>
                <DatePicker
                  label='YYY/M/D'
                  value={startDate}
                  onChange={(newValue) => {
                    setValue('startDate', newValue);
                  }}
                />
                <Typography variant='body_sm_regular'>~</Typography>
                <DatePicker
                  label='YYY/M/D'
                  value={endDate}
                  onChange={(newValue) => {
                    setValue('endDate', newValue);
                  }}
                />
              </Stack>
              {errors.endDate && (
                <Typography variant='caption' color='error'>
                  {errors.endDate.message as string}
                </Typography>
              )}
            </Stack>
          ),
        },
        {
          label: '購入日',
          children: (
            <Stack spacing={0.5} sx={{ color: 'common.white', maxWidth: '100%' }}>
              <Stack spacing={0.5} direction='row'>
                <DatePicker
                  label='YYY/M/D'
                  value={purchaseStartDate}
                  onChange={(newValue) => {
                    setValue('purchaseStartDate', newValue);
                  }}
                />
                <Typography variant='body_sm_regular'>~</Typography>
                <DatePicker
                  label='YYY/M/D'
                  value={purchaseEndDate}
                  onChange={(newValue) => {
                    setValue('purchaseEndDate', newValue);
                  }}
                />
              </Stack>
              {errors.purchaseEndDate && (
                <Typography variant='caption' color='error'>
                  {errors.purchaseEndDate.message as string}
                </Typography>
              )}
            </Stack>
          ),
        },
        {
          label: 'その他の項目',
          children: (
            <Controller
              name='others'
              control={control}
              render={({ field }) => (
                <KeywordInput
                  keywords={field.value}
                  onAddKeyword={(kw) => field.onChange([...field.value, kw])}
                  onRemoveKeyword={(kw) => field.onChange(field.value.filter((v: string) => v !== kw))}
                  placeholder='単語を入力してください'
                  sx={{ color: 'common.white' }}
                />
              )}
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
            onClick={handleSubmit(onSubmit)}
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
