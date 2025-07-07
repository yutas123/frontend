import type { AlertProps } from '@mui/material/Alert';
import { createComponentSet, type XAxis, type YAxis } from '@/shared/storybook/utils/createComponentSet';

export type ItemProps = {
  severity: AlertProps['severity'];
  variant: AlertProps['variant'];
  onclose: boolean;
  description: boolean;
  action: boolean;
  title: boolean;
};

export const onclose = [false, true];
export const description = [true, false];
export const variant: AlertProps['variant'][] = ['filled', 'outlined', 'standard'];

export const title = [true, false];
export const action = [false, true];
export const severity: AlertProps['severity'][] = ['error', 'warning', 'info', 'success'];

export const xAxis: XAxis<{
  onclose: boolean;
  description: boolean;
  variant: AlertProps['variant'];
}> = onclose.flatMap((on) =>
  description.map((desc) =>
    variant.map((v) => ({
      onclose: on,
      description: desc,
      variant: v,
    }))
  )
);

export const yAxis: YAxis<{
  title: boolean;
  action: boolean;
  severity: AlertProps['severity'];
}> = title.map((t) =>
  action.flatMap((a) =>
    severity.map((s) => ({
      title: t,
      action: a,
      severity: s,
    }))
  )
);

export const componentSet = createComponentSet(xAxis, yAxis);
