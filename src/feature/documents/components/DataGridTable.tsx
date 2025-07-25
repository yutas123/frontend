'use client';

import DeleteIcon from '@mui/icons-material/Delete';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import FolderIcon from '@mui/icons-material/Folder';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { Box, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import type { GridColDef, GridRowSelectionModel } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSelectionActions } from '@/feature/documents/hooks/useSelection';
import type { DocumentRow } from '@/feature/documents/types/documents';
import { DocumentUploadButton } from '@/feature/documentUpload/components/Button';
import { DocumentUploadDialogProvider } from '@/feature/documentUpload/hooks/useDialog';
import { usePropertyId } from '@/feature/properties';
import { DataGrid } from '@/shared/ui/DataGrid/DataGrid';

interface TableProps {
  data: DocumentRow[];
  onFolderClick: (path: string) => void;
}

export const DataGridTable = ({ data, onFolderClick }: TableProps) => {
  //const bathPath = useBasePath();
  // const buildFolderLink = (folder: string) =>
  //   `${bathPath}/properties/documents/?property_id=${propertyId}&folder=${encodeURIComponent(folder)}`;
  // // TODO : file link 未定
  // const buildFileLink = (folder: string) =>
  //   `${bathPath}/properties/documents/?property_id=${propertyId}&file=${encodeURIComponent(folder)}`;
  const router = useRouter();
  const { selectedIds, setSelectedIds } = useSelectionActions();
  const { propertyId } = usePropertyId();

  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [menuDocId, setMenuDocId] = useState<string | null>(null);
  const openMenu = Boolean(menuAnchorEl);

  //idがないため、ここのid はfilepath
  const handleMenuOpen = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    if (!selectedIds.includes(id)) {
      setSelectedIds([id]);
    }

    setMenuAnchorEl(e.currentTarget);
    setMenuDocId(id);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
    setMenuDocId(null);
  };
  // TODO: 物件詳細画面のquery設定
  const handleClickFile = (fileId: string) => {
    router.push('/properties/documents/details');
    console.log(fileId);
  };
  const columns: GridColDef<DocumentRow>[] = [
    {
      field: 'type',
      headerName: '種類',
      align: 'center',
      minWidth: 44,
      renderCell: ({ row }) => (
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {row.type === 'folder' ? <FolderIcon /> : <DescriptionOutlinedIcon />}
        </Box>
      ),
    },
    {
      field: 'name',
      headerName: '名前',
      flex: 1,
      minWidth: 300,
      renderCell: ({ row }) => {
        if (row.type === 'folder') {
          return (
            <Box display='flex' alignItems='center' justifyContent='space-between' height='100%'>
              <Typography component='span' sx={{ cursor: 'pointer' }} onClick={() => onFolderClick(row.filePath)}>
                {row.name}
              </Typography>
              <IconButton size='small' onClick={(e) => handleMenuOpen(e, row.filePath)}>
                <MoreHorizIcon fontSize='small' />
              </IconButton>
            </Box>
          );
        }
        return (
          <Box display='flex' alignItems='center' justifyContent='space-between' height='100%'>
            <Typography component='span' onClick={() => handleClickFile(row.fileId)}>
              {row.name}
            </Typography>
            <IconButton size='small' onClick={(e) => handleMenuOpen(e, row.filePath)}>
              <MoreHorizIcon fontSize='small' />
            </IconButton>
          </Box>
        );
      },
    },
    {
      field: 'createdAt',
      headerName: '登録日時',
      minWidth: 160,
      type: 'dateTime',
      valueGetter: (_value, row) => (row.createdAt ? new Date(row.createdAt) : null),
      valueFormatter: (value) => (value ? dayjs(value).format('YYYY/MM/DD HH:mm') : ''),
    },
    {
      field: 'updatedAt',
      headerName: '最終更新日時',
      minWidth: 160,
      type: 'dateTime',
      valueGetter: (_value, row) => (row.updatedAt ? new Date(row.updatedAt) : null),
      valueFormatter: (value) => (value ? dayjs(value).format('YYYY/MM/DD HH:mm') : ''),
    },
    {
      field: 'updatedByName',
      headerName: '更新者',
      minWidth: 160,
      valueGetter: (_value, row) => row.updatedByName,
    },
  ];

  // TODO : onclick アップロードモーダル, 色（仮）
  // TODO: スタイル調整

  if (data.length === 0) {
    return (
      <Box
        sx={{
          border: '1px dashed',
          borderColor: '#2F76E9',
          backgroundColor: 'rgba(47, 118, 233, 0.08)',
          height: '511px',
          flexGrow: 1,
          borderRadius: '6px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant='body1' align='center'>
          (dummy)書類をアップロードして
          <br />
          書類解析を始めましょう！
        </Typography>
        <DocumentUploadDialogProvider>
          <DocumentUploadButton propertyId={propertyId} variant='contained' sx={{ mt: 2 }}>
            アップロード
          </DocumentUploadButton>
        </DocumentUploadDialogProvider>
      </Box>
    );
  }

  return (
    <Box sx={{ height: 600, width: '100%' }}>
      <DataGrid
        rows={data}
        columns={columns}
        checkboxSelection
        disableRowSelectionOnClick
        disableColumnMenu
        hideFooter
        rowSelectionModel={{ type: 'include', ids: new Set<string>(selectedIds) }}
        onRowSelectionModelChange={(model: GridRowSelectionModel) => {
          setSelectedIds(Array.from(model.ids) as string[]);
        }}
      />
      {/* TODO: 名前変更＆削除モーダル */}

      <Menu anchorEl={menuAnchorEl} open={openMenu} onClose={handleMenuClose}>
        {selectedIds.length === 1 && (
          <MenuItem
            onClick={() =>
              alert(`名前変更, クリックされた行のファイル: ${menuDocId}, 選択されたファイル: ${selectedIds.join(', ')}`)
            }
          >
            名前を変更
          </MenuItem>
        )}
        <MenuItem
          onClick={() =>
            alert(`移動、 クリックされた行のファイル: ${menuDocId}, 選択されたファイル: ${selectedIds.join(', ')}`)
          }
        >
          移動
        </MenuItem>
        <MenuItem
          onClick={() =>
            alert(`削除、 クリックされた行のファイル: ${menuDocId}, 選択されたファイル: ${selectedIds.join(', ')}`)
          }
        >
          <DeleteIcon />
          削除
        </MenuItem>
      </Menu>
    </Box>
  );
};
