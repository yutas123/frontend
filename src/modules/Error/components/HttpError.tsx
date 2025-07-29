'use client';
import { Button, Stack } from '@mui/material';
import Typography from '@mui/material/Typography';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import Logo from '@/modules/common/Logo/components';
import MultiLineText from '@/modules/common/MultiLineText';
import type { StatusCodes } from '@/modules/Error/types/error';
import { useHead } from '@/modules/head';
import { errorMap } from '@/shared/utils/const/error';

export interface HttpErrorProps {
  statusCode: StatusCodes;
}

const HttpError: React.FC<HttpErrorProps> = ({ statusCode }) => {
  const router = useRouter();
  const errorInfo = useMemo(() => errorMap[statusCode], [statusCode]);

  useHead({
    title: `${statusCode}エラー | 不動産AI`,
  });

  const handleClick = () => {
    router.push('/');
  };

  return (
    <Stack alignItems='center' justifyContent='center'>
      <Logo sx={{ width: 294, height: 110, mt: '71px', mb: '92px', fontWeight: '700' }} />
      <Typography component='h4' variant='h4'>
        {statusCode}エラー
      </Typography>
      <Stack alignItems='center' justifyContent='center' gap={2}>
        <Typography
          variant='body_md_regular'
          component='p'
          sx={{
            mt: '14px',
            textAlign: 'center',
            fontWeight: '400',
          }}
        >
          <MultiLineText text={errorInfo.description} />
        </Typography>
        <Stack direction='row' gap={2} mt={4}>
          <Button variant='contained' onClick={handleClick} size='large'>
            ログイン画面へ戻る
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default HttpError;
