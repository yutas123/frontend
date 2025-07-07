import { Button, Snackbar as MuiSnackbar } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useEffect, useState } from 'react';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiSnackbar> = {
  title: 'MUI/Snackbar',
  component: MuiSnackbar,
  parameters: {
    ...createMuiParameters('snackbar'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SnackbarTemplate: Story['render'] = (args) => {
  const [open, setOpen] = useState(args.open);
  useEffect(() => {
    setOpen(args.open);
  }, [args.open]);
  return (
    <MuiSnackbar
      open={open}
      message={args.message}
      action={
        <Button color='primary' size='small'>
          LABEL
        </Button>
      }
      sx={{ position: 'relative' }}
      onClose={() => setOpen(false)}
      anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
    />
  );
};

export const Snackbar: Story = {
  args: {
    open: true,
    message: '{Message}',
  },
  argTypes: {
    open: {
      control: 'boolean',
    },
  },
  render: SnackbarTemplate,
};
