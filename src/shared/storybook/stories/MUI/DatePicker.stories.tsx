import { TextField } from '@mui/material';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateField as MuiDateField } from '@mui/x-date-pickers/DateField';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { StaticDatePicker } from '@mui/x-date-pickers/StaticDatePicker';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import dayjs from 'dayjs';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet } from '@/shared/storybook/constants/chromeNativeDateTimePicker';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof DesktopDatePicker> = {
  title: 'MUI/Date Picker',
  component: DesktopDatePicker,
  parameters: {
    ...createMuiParameters('datePicker'),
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

export const DesktopDatePickerStory: Story = {
  name: 'DesktopDatePicker',
  render: () => <DesktopDatePicker label='Label' defaultValue={dayjs('2023-12-14')} format='MM/DD/YYYY' />,
};

export const MobileDatePickerStory: Story = {
  name: 'MobileDatePicker',
  render: () => <MobileDatePicker label='Label' defaultValue={dayjs('2023-12-14')} format='MM/DD/YYYY' />,
};

export const StaticDatePickerStory: Story = {
  name: 'StaticDatePicker',
  render: () => <StaticDatePicker defaultValue={dayjs('2023-12-14')} displayStaticWrapperAs='desktop' />,
};

const ChromeNativePicker = ({ pickerType }: { pickerType: 'datetime' | 'date' | 'time'; variant: string }) => {
  const getInputType = () => {
    switch (pickerType) {
      case 'datetime':
        return 'datetime-local';
      case 'date':
        return 'date';
      case 'time':
        return 'time';
      default:
        return 'date';
    }
  };

  const getDefaultValue = () => {
    switch (pickerType) {
      case 'datetime':
        return '2020-09-23T22:30';
      case 'date':
        return '2020-09-23';
      case 'time':
        return '22:30';
      default:
        return '2020-09-23';
    }
  };

  return <TextField type={getInputType()} defaultValue={getDefaultValue()} />;
};

export const ChromeNativeDateTimePickerStory: Story = {
  name: 'Chrome Native Date and Time Picker',
  render: () => <ComponentSetTable componentSet={componentSet} RenderComponent={ChromeNativePicker} />,
};

const DateFieldComponent = (props: { clearable: boolean }) => (
  <MuiDateField
    label='Label'
    format='MM/DD/YYYY'
    clearable={props.clearable}
    defaultValue={dayjs('2023-12-14')}
    sx={{ width: 320 }}
  />
);

const DateFieldTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={DateFieldComponent} />
);

export const DateField: Story = {
  render: DateFieldTemplate,
  decorators: [
    (Story) => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Story />
      </LocalizationProvider>
    ),
  ],
};
