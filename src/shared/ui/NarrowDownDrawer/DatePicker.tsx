import { DatePicker as MuiDatePicker } from '@mui/x-date-pickers';
import type { DatePickerProps } from '@mui/x-date-pickers/DatePicker';

const DatePicker = (props: DatePickerProps) => {
  return (
    <MuiDatePicker
      format='YYYY/M/D'
      slotProps={{
        textField: {
          InputLabelProps: {
            shrink: false,
            sx: { display: 'none' },
          },
          sx: {
            '& .MuiInputAdornment-root': {
              display: 'none',
            },
            cursor: 'pointer',
          },
          onClick: (event) => {
            const pickerButton = event.currentTarget.parentElement?.querySelector('[aria-label="Choose date"]');
            if (pickerButton) {
              (pickerButton as HTMLElement).click();
            }
          },
        },
      }}
      {...props}
    />
  );
};

export default DatePicker;
