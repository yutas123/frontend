import type { DialogProps } from '@mui/material/Dialog';
import type { DialogContentProps } from '@mui/material/DialogContent';

export type DialogContent = boolean;
export type DialogTitle = boolean;
export type DialogActions = boolean;

export type ActionType = 'Action1' | 'Action2' | 'Action3';

export type DialogItemExtraProps = DialogProps &
  DialogContentProps & {
    dialogContent: DialogContent;
    dialogTitle: DialogTitle;
    dialogActions: DialogActions;
    action: ActionType;
  };

export type DialogActionItemProps = {
  action: ActionType;
};
