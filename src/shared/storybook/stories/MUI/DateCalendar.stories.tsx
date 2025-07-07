import { styled } from '@mui/material/styles';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { PickersDay, type PickersDayProps } from '@mui/x-date-pickers/PickersDay';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import dayjs from 'dayjs';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet, type DateCellState } from '@/shared/storybook/constants/dateCalendar';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof PickersDay> = {
  title: 'MUI/Date Calendar',
  component: PickersDay,
  parameters: {
    ...createMuiParameters('dateCalendar'),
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

const StyledPickersDay = styled(PickersDay)<PickersDayProps & { state: DateCellState }>(({ theme, state }) => ({
  width: 40,
  height: 40,
  fontSize: '0.875rem',
  fontWeight: 400,
  borderRadius: 4,

  ...(state === 'enabled' && {
    color: theme.palette.text.primary,
    backgroundColor: 'transparent',
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  }),

  ...(state === 'disabled' && {
    color: theme.palette.text.disabled,
    backgroundColor: 'transparent',
    pointerEvents: 'none',
  }),

  ...(state === 'hover' && {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.action.hover,
  }),

  ...(state === 'selected' && {
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.primary.main,
    '&:hover': {
      backgroundColor: theme.palette.primary.dark,
    },
  }),

  ...(state === 'today' && {
    color: theme.palette.text.primary,
    backgroundColor: 'transparent',
    border: `1px solid ${theme.palette.text.primary}`,
    '&:hover': {
      backgroundColor: theme.palette.action.hover,
    },
  }),

  ...(state === 'pressed' && {
    color: theme.palette.primary.main,
    backgroundColor: theme.palette.primary.light,
  }),

  ...(state === 'selectedDisabled' && {
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.primary.main,
    opacity: 0.6,
    pointerEvents: 'none',
  }),
}));

const DateCell = (props: { state: DateCellState } & any) => {
  const { state, ...otherProps } = props;
  const day = dayjs('2023-11-11');

  const getProps = (): Partial<PickersDayProps> => {
    switch (state) {
      case 'disabled':
        return { disabled: true };
      case 'selected':
        return { selected: true };
      case 'today':
        return { today: true };
      case 'selectedDisabled':
        return { selected: true, disabled: true };
      default:
        return {};
    }
  };

  return (
    <StyledPickersDay
      day={day}
      state={state}
      onDaySelect={() => {}}
      outsideCurrentMonth={false}
      isFirstVisibleCell={false}
      isLastVisibleCell={false}
      {...getProps()}
      {...otherProps}
    />
  );
};

const DateTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={DateCell} />
);

export const Date: Story = {
  render: DateTemplate,
};

import { Box, Button, Typography } from '@mui/material';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { MonthCalendar } from '@mui/x-date-pickers/MonthCalendar';
import { YearCalendar } from '@mui/x-date-pickers/YearCalendar';
import { useState } from 'react';
import { componentSet as datePickerComponentSet, type ViewType } from '@/shared/storybook/constants/datePicker';

const CustomPickersDay = (props: any) => {
  const { day, outsideCurrentMonth, ...other } = props;
  const isMarked = day.date() === 12 || day.date() === 22;

  return (
    <Box sx={{ position: 'relative' }}>
      <PickersDay {...other} day={day} outsideCurrentMonth={outsideCurrentMonth} />
      {isMarked && !outsideCurrentMonth && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 2,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 4,
            height: 4,
            bgcolor: 'primary.main',
            borderRadius: '50%',
          }}
        />
      )}
    </Box>
  );
};

const DatePickerCalendar = (props: { hasHeader: boolean; hasFooter: boolean; viewType: ViewType }) => {
  const { hasHeader, hasFooter, viewType } = props;
  const [value, setValue] = useState(dayjs('2023-12-02'));

  const HeaderComponent = hasHeader ? (
    <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
      <Typography variant='body2' color='text.secondary'>
        Select Date
      </Typography>
      <Typography variant='h6'>{value.format('ddd, MMM D')}</Typography>
    </Box>
  ) : null;

  const FooterComponent = hasFooter ? (
    <Box sx={{ p: 1, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
      <Button size='small' onClick={() => setValue(dayjs('2023-12-02'))}>
        キャンセル
      </Button>
      <Button variant='contained' size='small'>
        決定
      </Button>
    </Box>
  ) : null;

  const renderCalendar = () => {
    const commonProps = {
      value: value,
      onChange: (newValue: any) => setValue(newValue || dayjs()),
    };

    switch (viewType) {
      case 'Date':
        return <DateCalendar {...commonProps} />;

      case 'Date Dynamic Data':
        return (
          <DateCalendar
            {...commonProps}
            slots={{
              day: CustomPickersDay,
            }}
          />
        );

      case 'Date Outside Current':
        return <DateCalendar {...commonProps} showDaysOutsideCurrentMonth />;

      case 'Date Week Number':
        return <DateCalendar {...commonProps} displayWeekNumber />;

      case 'Month':
        return <MonthCalendar {...commonProps} />;

      case 'Year':
        return <YearCalendar {...commonProps} />;

      default:
        return <DateCalendar {...commonProps} />;
    }
  };

  return (
    <Box
      sx={{
        border: '1px solid #e0e0e0',
        borderRadius: 1,
        bgcolor: 'background.paper',
        width: 'fit-content',
      }}
    >
      {HeaderComponent}
      <Box sx={{ p: 1 }}>{renderCalendar()}</Box>
      {FooterComponent}
    </Box>
  );
};

const DatePickerTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={datePickerComponentSet} RenderComponent={DatePickerCalendar} />
);

export const DatePickerStory: Story = {
  render: DatePickerTemplate,
};

import { MobileTimePicker } from '@mui/x-date-pickers/MobileTimePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { componentSet as timePickerComponentSet } from '@/shared/storybook/constants/timePicker';

const TimePickerComponent = (props: { actions: boolean; deviceType: string }) => {
  const { actions, deviceType } = props;
  const [value, setValue] = useState(dayjs().hour(12).minute(30));

  const commonProps = {
    label: 'Select Time',
    value: value,
    onChange: (newValue: any) => setValue(newValue || dayjs()),
    format: 'HH:mm',
  };

  const ActionButtons = actions ? (
    <Box sx={{ mt: 1, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
      <Button size='small' onClick={() => setValue(dayjs().hour(12).minute(30))}>
        キャンセル
      </Button>
      <Button variant='contained' size='small'>
        決定
      </Button>
    </Box>
  ) : null;

  return (
    <Box sx={{ width: 'fit-content' }}>
      {deviceType === 'Mobile' ? <MobileTimePicker {...commonProps} /> : <TimePicker {...commonProps} />}
      {ActionButtons}
    </Box>
  );
};

const TimePickerTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={timePickerComponentSet} RenderComponent={TimePickerComponent} />
);

export const TimePickerStory: Story = {
  render: TimePickerTemplate,
};

import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { MobileDateTimePicker } from '@mui/x-date-pickers/MobileDateTimePicker';
import {
  type DeviceType,
  componentSet as dateTimePickerComponentSet,
} from '@/shared/storybook/constants/dateTimePicker';

const DateTimePickerComponent = (props: { deviceType: DeviceType }) => {
  const { deviceType } = props;
  const [value, setValue] = useState(dayjs('2023-12-01T14:00'));

  const commonProps = {
    label: 'SELECT DATE & TIME',
    value: value,
    onChange: (newValue: any) => setValue(newValue || dayjs()),
    format: 'YYYY年MM月DD日 HH:mm',
    ampm: true,
  };

  const ActionButtons = (
    <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
      <Button size='small' onClick={() => setValue(dayjs('2023-12-01T14:00'))}>
        キャンセル
      </Button>
      <Button variant='contained' size='small'>
        決定
      </Button>
    </Box>
  );

  return (
    <Box sx={{ width: deviceType === 'Mobile' ? 320 : 400, p: 2 }}>
      {deviceType === 'Mobile' ? (
        <MobileDateTimePicker
          {...commonProps}
          slotProps={{
            actionBar: {
              actions: ['cancel', 'accept'],
            },
          }}
        />
      ) : (
        <DateTimePicker
          {...commonProps}
          slotProps={{
            actionBar: {
              actions: ['cancel', 'accept'],
            },
          }}
        />
      )}
      {ActionButtons}
    </Box>
  );
};

const DateTimePickerTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={dateTimePickerComponentSet} RenderComponent={DateTimePickerComponent} />
);

export const DateTimePickerStory: Story = {
  render: DateTimePickerTemplate,
};
