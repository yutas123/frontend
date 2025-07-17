'use client';

import { Breadcrumbs, Link as MuiLink } from '@mui/material';
import { useSearchParams } from 'next/navigation';

interface DocumentBreadcrumbsProps {
  propertyId: string;
  folderRootPath: string;
  routeBase: string;
}

export const DocumentBreadcrumbs: React.FC<DocumentBreadcrumbsProps> = ({ propertyId, folderRootPath, routeBase }) => {
  const searchParams = useSearchParams();

  const folderParam = searchParams.get('folder');
  const folderPath = decodeURIComponent(folderParam || folderRootPath);

  const folderSegments = folderPath
    .replace(new RegExp(`^${folderRootPath}`), '')
    .split('/')
    .filter(Boolean);

  const buildFolderHref = (index: number) => {
    const segmentPath = [folderRootPath, ...folderSegments.slice(0, index + 1)].join('/');
    const encoded = encodeURIComponent(segmentPath);
    return `${routeBase}/?property_id=${propertyId}&folder=${encoded}`;
  };

  return (
    <Breadcrumbs aria-label='breadcrumb'>
      <MuiLink href={`${routeBase}/?property_id=${propertyId}`}>書類一覧</MuiLink>
      {folderSegments.map((seg, i) => (
        <MuiLink key={buildFolderHref(i)} href={buildFolderHref(i)}>
          {seg}
        </MuiLink>
      ))}
    </Breadcrumbs>
  );
};
