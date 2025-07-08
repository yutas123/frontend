import CloseIcon from '@mui/icons-material/Close';
import { AlertTitle, Button, ButtonGroup, boxClasses, IconButton, Alert as MuiAlert } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet as alertComponentSet, type ItemProps } from '@/shared/storybook/constants/alert';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiAlert> = {
  title: 'MUI/Alert',
  component: MuiAlert,
  parameters: {
    ...createMuiParameters('alert'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const Item: React.FC<ItemProps> = (props) => {
  const { severity, variant, onclose, description, action, title } = props;

  return (
    <MuiAlert
      severity={severity}
      variant={variant}
      //TODO: actionが表示される時、xボタンが表示されない
      onClose={onclose && !action ? () => {} : undefined}
      slotProps={{ action }}
      action={
        action ? (
          <ButtonGroup size='small' color='inherit'>
            <Button variant='text'>LABEL</Button>
            {onclose && (
              <IconButton size='small' color='inherit' onClick={() => {}}>
                <CloseIcon />
              </IconButton>
            )}
          </ButtonGroup>
        ) : undefined
      }
    >
      {title && <AlertTitle>{`{Title}`}</AlertTitle>}
      {description && `{Description}`}
    </MuiAlert>
  );
};

const AlertTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={alertComponentSet}
    RenderComponent={Item}
    args={args}
    sx={{
      [`& > .${boxClasses.root}`]: {
        minWidth: '320px',
      },
    }}
  />
);

export const Alert: Story = {
  args: { variant: 'filled' },
  render: AlertTemplate,
};
