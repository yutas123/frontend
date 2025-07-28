'use client';
import { Breadcrumbs, Link, Typography } from '@mui/material';

interface DocumentBreadcrumbsProps {
  currentDirectory: string;
  onCrumbClick: (newDir: string) => void;
}

export const DocumentBreadcrumbs: React.FC<DocumentBreadcrumbsProps> = ({ currentDirectory, onCrumbClick }) => {
  // ファイルパス分割
  const segments = currentDirectory.replace(/^\//, '').split('/').filter(Boolean);

  // ファイルパス生成（currentDirectory用）
  const paths = segments.map((_, idx) => `/${segments.slice(0, idx + 1).join('/')}`);

  return (
    <Breadcrumbs aria-label='breadcrumb' sx={{ pl: 4 }}>
      <Link data-id-spec:DOC-01-01-A-2 component='button' underline='hover' onClick={() => onCrumbClick('/')}>
        書類一覧
      </Link>

      {segments.map((seg, idx) => {
        const path = paths[idx];
        const isLast = idx === segments.length - 1;

        if (isLast) {
          //現在のフォルダ名クリック不可
          return (
            <Typography key={path} color='text.primary' fontWeight='bold'>
              {seg}
            </Typography>
          );
        } else {
          return (
            <Link key={path} data-id-spec:DOC-01-01-A-2 component='button' onClick={() => onCrumbClick(path)}>
              {seg}
            </Link>
          );
        }
      })}
    </Breadcrumbs>
  );
};
