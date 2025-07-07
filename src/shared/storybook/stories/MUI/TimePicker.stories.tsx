import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { MobileTimePicker } from '@mui/x-date-pickers/MobileTimePicker';
import { StaticTimePicker } from '@mui/x-date-pickers/StaticTimePicker';
import { TimeField as MuiTimeField } from '@mui/x-date-pickers/TimeField';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import dayjs from 'dayjs';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet } from '@/shared/storybook/constants/timeField';

const meta: Meta<typeof TimePicker> = {
  title: 'MUI/Time Picker',
  component: TimePicker,
  parameters: {
    ...createMuiParameters('timePicker'),
  },
  decorators: [
    (Story) => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Story />
      </LocalizationProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const DesktopTimePicker: Story = {
  render: () => <TimePicker label='Label' defaultValue={dayjs().hour(12).minute(0)} format='hh:mm A' />,
};

export const MobileTimePickerStory: Story = {
  name: 'MobileTimePicker',
  render: () => <MobileTimePicker label='Label' defaultValue={dayjs().hour(3).minute(30)} format='hh:mm A' />,
};

export const StaticTimePickerStory: Story = {
  name: 'StaticTimePicker',
  render: () => <StaticTimePicker defaultValue={dayjs().hour(3).minute(30)} orientation='portrait' />,
};

const TimeFieldTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={MuiTimeField} args={args} />
);

export const TimeField: Story = {
  args: {
    label: 'Label',
    defaultValue: dayjs().hour(12).minute(0),
    format: 'hh:mm aa',
    sx: { width: 320 },
  },
  render: TimeFieldTemplate,
};
