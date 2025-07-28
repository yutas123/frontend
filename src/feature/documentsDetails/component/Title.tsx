import { Button, Typography } from '@mui/material';
import { Title } from '@/shared/ui/Title';

type DocumentsDetailsTitle = {
  title: string;
  onClickButton: () => void;
};

export const DocumentsDetailsTitle: React.FC<DocumentsDetailsTitle> = ({ title, onClickButton }) => {
  const titleLeftSlot = [
    <Typography key='left_1' variant='body_md_bold'>
      {title}
    </Typography>,
  ];
  const titleRightSlot = [
    <Button
      key='right_1'
      variant='outlined'
      sx={{
        backgroundColor: 'common.white',
      }}
      onClick={onClickButton}
    >
      書類情報
    </Button>,
  ];

  return <Title leftSlot={titleLeftSlot} rightSlot={titleRightSlot} />;
};
