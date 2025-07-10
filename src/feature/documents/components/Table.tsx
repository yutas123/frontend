'use client';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  Checkbox,
  IconButton,
  Menu,
  MenuItem,
  Link as MuiLink,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { useState } from 'react';
import { useSelectionActions } from '@/feature/documents/hooks/useSelection';

// TODO : 型要調整
interface TableProps {
  data: DocumentRow[];
  propertyId: string;
}

interface DocumentRow {
  documentId: string;
  type: string;
  name: string;
  uploadDateTime: string;
  updateDateTime: string;
  updatedBy: string;
}

export const Table = ({ data, propertyId }: TableProps) => {
  const { toggleId, selectedIds, isAllSelected, setSelectedIds, clear } = useSelectionActions();
  const [menuAnchorEl, setMenuAnchorEl] = useState<HTMLElement | null>(null);
  const [menuDocId, setMenuDocId] = useState<string | null>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    setMenuAnchorEl(event.currentTarget);
    setMenuDocId(id);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
    setMenuDocId(null);
  };

  const buildFolderLink = (folderId: string) => {
    return `/documents?propertyId=${propertyId}&folder=${folderId}`;
  };

  // TODO: MUIアイコンとスタイル調整,ヘッダーをDataGridに変える
  return (
    <TableContainer>
      <MuiTable>
        <TableHead>
          <TableRow>
            <TableCell padding='checkbox'>
              <Checkbox
                checked={isAllSelected(data.length)}
                onChange={(e) => {
                  e.target.checked ? setSelectedIds(data.map((item) => item.documentId)) : clear();
                }}
              />
            </TableCell>
            <TableCell>種類</TableCell>
            <TableCell>名前</TableCell>
            <TableCell>登録日時</TableCell>
            <TableCell>最終更新日時</TableCell>
            <TableCell>更新者</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.documentId} hover>
              <TableCell padding='checkbox'>
                <Checkbox checked={selectedIds.includes(item.documentId)} onChange={() => toggleId(item.documentId)} />
              </TableCell>
              <TableCell>{item.type === 'folder' ? 'フォルダ' : 'ファイル'}</TableCell>
              <TableCell>
                {item.type === 'folder' ? (
                  <MuiLink href={buildFolderLink(item.documentId)} underline='hover'>
                    {item.name}
                  </MuiLink>
                ) : (
                  item.name
                )}
                <IconButton size='small' onClick={(e) => handleMenuOpen(e, item.documentId)}>
                  <MoreVertIcon fontSize='small' />
                </IconButton>
                <Menu anchorEl={menuAnchorEl} open={Boolean(menuAnchorEl)} onClose={handleMenuClose}>
                  <MenuItem onClick={() => alert(`Rename ${menuDocId}`)}>名前を変更</MenuItem>
                  <MenuItem onClick={() => alert(`Delete ${menuDocId}`)}>削除</MenuItem>
                </Menu>
              </TableCell>
              <TableCell>{item.uploadDateTime}</TableCell>
              <TableCell>{item.updateDateTime}</TableCell>
              <TableCell>{item.updatedBy}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};
