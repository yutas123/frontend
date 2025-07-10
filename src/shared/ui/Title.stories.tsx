import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { Title as TitleComponent } from '@/shared/ui/Title';

const meta: Meta<typeof TitleComponent> = {
  title: 'UI/Title',
  component: TitleComponent,
  ...createUIComponentMeta('title'),
  tags: ['autodocs'],
  argTypes: {
    leftSlot: {
      control: false,
      description: 'Array of left slot items (React nodes)',
    },
    centerSlot: {
      control: false,
      description: 'Array of center slot items (React nodes)',
    },
    rightSlot: {
      control: false,
      description: 'Array of right slot items (React nodes)',
    },
  },
} satisfies Meta<typeof TitleComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    leftSlot: [
      <InstanceSlot key='left-1' sx={{ minWidth: 80 }} />,
    ],
    centerSlot: [
      <InstanceSlot key='center-1' sx={{ minWidth: 200, minHeight: 32 }} />,
    ],
    rightSlot: [
      <InstanceSlot key='right-1' sx={{ minWidth: 60 }} />,
      <InstanceSlot key='right-2' sx={{ minWidth: 60 }} />,
    ],
  },
};
