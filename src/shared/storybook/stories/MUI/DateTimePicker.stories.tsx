import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimeField as MuiDateTimeField } from '@mui/x-date-pickers/DateTimeField';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { MobileDateTimePicker } from '@mui/x-date-pickers/MobileDateTimePicker';
import { StaticDateTimePicker } from '@mui/x-date-pickers/StaticDateTimePicker';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import dayjs from 'dayjs';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet as dateTimeFieldComponentSet } from '@/shared/storybook/constants/dateTimeField';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet as staticDateTimePickerComponentSet } from '@/shared/storybook/constants/staticDateTimePicker';

const meta: Meta<typeof DateTimePicker> = {
  title: 'MUI/Date Time Picker',
  component: DateTimePicker,
  parameters: {
    ...createMuiParameters('dateTimePicker'),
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

export const DesktopTimePickerStory: Story = {
  name: 'DesktopTimePicker',
  render: () => (
    <DateTimePicker label='Select date and time' defaultValue={dayjs('2022-04-17T12:00')} format='MM/DD/YYYY hh:mm A' />
  ),
};

const DateTimeFieldComponent = (props: { clearable: boolean }) => (
  <MuiDateTimeField
    label='Label'
    format='MM/DD/YYYY hh:mm aa'
    clearable={props.clearable}
    defaultValue={dayjs('2023-12-14T12:00')}
    sx={{ minWidth: '320px' }}
  />
);

const DateTimeFieldTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={dateTimeFieldComponentSet} RenderComponent={DateTimeFieldComponent} />
);

export const MobileDateTimePickerStory: Story = {
  name: 'MobileDateTimePicker',
  render: () => <MobileDateTimePicker defaultValue={dayjs('2022-04-17T15:30')} />,
};

const StaticDateTimePickerComponent = (props: { orientation: 'portrait' | 'landscape'; view: 'day' | 'hours' }) => (
  <StaticDateTimePicker
    orientation={props.orientation}
    view={props.view}
    defaultValue={dayjs('2023-12-01T02:00')}
    sx={{
      ...(props.orientation === 'landscape' && {
        '& .MuiTypography-root': {
          whiteSpace: 'nowrap',
        },
      }),
    }}
  />
);

const StaticDateTimePickerTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={staticDateTimePickerComponentSet} RenderComponent={StaticDateTimePickerComponent} />
);

export const StaticDateTimePickerStory: Story = {
  name: 'StaticDateTimePicker',
  render: StaticDateTimePickerTemplate,
};

export const DateTimeFieldStory: Story = {
  name: 'DateTimeField',
  render: DateTimeFieldTemplate,
};
