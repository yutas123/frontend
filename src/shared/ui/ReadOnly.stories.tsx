import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import ReadOnly, { type ReadOnlyProps } from '@/shared/ui/ReadOnly';

const meta: Meta<ReadOnlyProps> = {
  title: 'UI/ReadOnly',
  component: ReadOnly,
  ...createUIComponentMeta('readOnly'),
  tags: ['autodocs'],
} satisfies Meta<ReadOnlyProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Label',
    value: 'Text',
  },
  render: (args) => <ReadOnly {...args} />,
};
