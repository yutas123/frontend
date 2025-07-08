import { Box, boxClasses, CircularProgress, LinearProgress, Typography } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import {
  type CircularProgressWithLabelProps,
  circularProgressComponentSet,
  linearProgressComponentSet,
} from '@/shared/storybook/constants/progress';

const meta: Meta<typeof LinearProgress> = {
  title: 'MUI/Progress',
  component: LinearProgress,
  parameters: {
    ...createMuiParameters('progress'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 公式ドキュメントのコードを参考
 * @see https://mui.com/material-ui/react-progress/#linear-with-label
 */
const LinearProgressWithLabel = (props: React.ComponentProps<typeof LinearProgress> & { label: boolean }) => {
  const { label, variant, value, ...progressProps } = props;

  return (
    <>
      <LinearProgress
        {...progressProps}
        variant={variant}
        value={value}
        valueBuffer={value}
        sx={label ? { flexGrow: 1, mr: 2 } : {}}
      />
      {label && (
        <Typography variant='body2' color='text.secondary' sx={{ flexGrow: 0 }}>
          {value}%
        </Typography>
      )}
    </>
  );
};

const LinearTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={linearProgressComponentSet}
    RenderComponent={LinearProgressWithLabel}
    args={args}
    sx={{
      [`& > .${boxClasses.root}`]: {
        minWidth: 200,
      },
    }}
  />
);

export const Linear: Story = {
  args: { value: 50 },
  argTypes: {
    value: {
      control: 'range',
      min: 0,
      max: 100,
      step: 1,
    },
  },
  render: LinearTemplate,
};

/**
 * 公式ドキュメントのコードを参考
 * @see https://mui.com/material-ui/react-progress/#circular-with-label
 */
const CircularProgressWithLabel: React.FC<CircularProgressWithLabelProps> = (props) => {
  const { size, value, ...progressProps } = props;

  return (
    <Box sx={{ position: 'relative', display: 'inline-flex' }}>
      <CircularProgress {...progressProps} size={size} variant='determinate' value={value} />
      {size === 32 && (
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography variant='body2' color='text.secondary'>
            {value}%
          </Typography>
        </Box>
      )}
    </Box>
  );
};

const CircularTemplate: Story['render'] = (args) => {
  return (
    <ComponentSetTable
      componentSet={circularProgressComponentSet}
      RenderComponent={CircularProgressWithLabel}
      args={args}
    />
  );
};

export const Circular: Story = {
  args: {
    value: 75,
  },
  argTypes: {
    value: {
      control: 'range',
      min: 0,
      max: 100,
      step: 1,
    },
  },
  render: CircularTemplate,
};
