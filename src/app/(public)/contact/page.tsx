'use client';

import { Box, Typography } from '@mui/material';
import { Title } from '@/shared/ui/Title';

const ContactPage = () => {
  return (
    <>
      <Title
        leftSlot={[
          <Typography key='left-1' variant='body_md_bold'>
            問い合わせ
          </Typography>,
        ]}
        centerSlot={[]}
        rightSlot={[]}
      />
      <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Typography variant='h6' color='error'>
          選定する外部サービス次第で 画面作成有無が決定予定
        </Typography>
      </Box>
    </>
  );
};

export default ContactPage;
