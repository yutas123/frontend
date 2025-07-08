import {
  Button as MuiButton,
  Dialog as MuiDialog,
  DialogActions as MuiDialogActions,
  DialogContent as MuiDialogContent,
  DialogTitle as MuiDialogTitle,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useArgs } from 'storybook/preview-api';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import type { DialogActionItemProps, DialogItemExtraProps } from '@/shared/storybook/constants/dialog';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<DialogItemExtraProps> = {
  title: 'MUI/Dialog',
  component: MuiDialog,
  parameters: {
    ...createMuiParameters('dialog'),
  },
  argTypes: {
    dividers: { control: { type: 'boolean' } },
    dialogContent: { control: { type: 'boolean' } },
    dialogTitle: { control: { type: 'boolean' } },
    dialogActions: { control: { type: 'boolean' } },
    action: {
      control: { type: 'select' },
      options: ['Action1', 'Action2', 'Action3'],
    },
    maxWidth: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const DialogActionButtons: React.FC<DialogActionItemProps> = ({ action }) => {
  switch (action) {
    case 'Action1':
      return (
        <MuiButton size='medium' color='primary' variant='contained'>
          Action
        </MuiButton>
      );
    case 'Action2':
      return (
        <>
          <MuiButton size='medium' color='primary' variant='outlined'>
            Action
          </MuiButton>
          <MuiButton size='medium' color='primary' variant='contained'>
            Action
          </MuiButton>
        </>
      );
    default:
      return (
        <>
          <MuiButton size='medium' color='primary' variant='text'>
            Action
          </MuiButton>
          <MuiButton size='medium' color='primary' variant='text'>
            Action
          </MuiButton>
          <MuiButton size='medium' color='primary' variant='text'>
            Action
          </MuiButton>
        </>
      );
  }
};

const DialogTemplate: Story['render'] = function Render(args) {
  const [{ open }, updateArgs] = useArgs();

  const handleClose = () => updateArgs({ open: false });

  return (
    <MuiDialog open={open} maxWidth={args.maxWidth} fullWidth onClose={handleClose}>
      {args.dialogTitle && <MuiDialogTitle>Title</MuiDialogTitle>}
      {args.dialogContent && (
        <MuiDialogContent dividers={args.dividers}>
          <InstanceSlot />
        </MuiDialogContent>
      )}
      {args.dialogActions && (
        <MuiDialogActions sx={{ justifyContent: 'flex-end' }}>
          <DialogActionButtons action={args.action} />
        </MuiDialogActions>
      )}
    </MuiDialog>
  );
};

export const Default: Story = {
  args: {
    open: true,
    dividers: true,
    dialogContent: true,
    dialogTitle: true,
    dialogActions: true,
    maxWidth: 'xs',
    action: 'Action2',
  },
  render: DialogTemplate,
};
