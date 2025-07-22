import EditIcon from '@mui/icons-material/Edit';
import { Box, TableCell, TextField, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

interface EditableTableCellProps {
  value: string | number;
  onSave: (newValue: string) => Promise<void>;
  fieldKey: string;
  isDisabled?: boolean;
}

/**
 * 編集可能なTableCellコンポーネント
 * クリックで編集モード、Enterで保存
 */
export const EditableTableCell = ({ value, onSave, isDisabled = false }: EditableTableCellProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(String(value || ''));
  const [isSaving, setIsSaving] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // value が変更された時に editValue も更新
  useEffect(() => {
    setEditValue(String(value || ''));
  }, [value]);

  // 編集モードに入った時にフォーカス
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = () => {
    if (!isDisabled) {
      setIsEditing(true);
    }
  };

  const handleKeyDown = async (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      await handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleBlur = async () => {
    setIsEditing(false);
    // フォーカスが外れた時も保存する
    // await handleSave();
  };

  const handleSave = async () => {
    if (isSaving) return;

    setIsSaving(true);
    try {
      await onSave(editValue);
      setIsEditing(false);
    } catch (error) {
      // エラーが発生した場合、編集モードを維持
      console.error('保存に失敗しました:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditValue(String(value || ''));
    setIsEditing(false);
  };

  return (
    <TableCell
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        cursor: isDisabled ? 'default' : 'pointer',
        position: 'relative',
        '&:hover': {
          backgroundColor: isDisabled ? 'transparent' : 'action.hover',
        },
      }}
    >
      {isEditing ? (
        <TextField
          inputRef={inputRef}
          value={editValue}
          // onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          disabled={isSaving}
          size='small'
          fullWidth
          variant='standard'
          sx={{
            '& .MuiInput-underline:before': {
              borderBottomColor: 'primary.main',
            },
            '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
              borderBottomColor: 'primary.main',
            },
            '& .MuiInput-underline:after': {
              borderBottomColor: 'primary.main',
            },
          }}
        />
      ) : (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: '1.5rem',
          }}
        >
          <Typography
            sx={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {value || 'ー'}
          </Typography>
          {isHovered && !isDisabled && (
            <EditIcon
              color='primary'
              sx={{
                fontSize: '1rem',
              }}
            />
          )}
        </Box>
      )}
    </TableCell>
  );
};
