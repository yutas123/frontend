import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { createUIComponentMeta } from '@/shared/storybook/constants/ui';
import { Navbar as NavbarComponent } from '@/shared/ui/Navbar';

const meta: Meta<typeof NavbarComponent> = {
  title: 'UI/Navbar',
  component: NavbarComponent,
  ...createUIComponentMeta('navbar'),
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
    },
  },

  tags: ['autodocs'],
  argTypes: {
    logo: {
      control: false,
      description: 'Logo component to display in the navbar',
    },
    navbarItem: {
      control: false,
      description: 'Array of navigation items (React nodes)',
    },
    toolbar: {
      control: false,
      description: 'Array of toolbar items (React nodes)',
    },
  },
} satisfies Meta<typeof NavbarComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Navbar: Story = {
  args: {
    logo: <InstanceSlot sx={{ height: 24, width: 69 }} />,
    navbarItem: [
      <InstanceSlot key='nav-1' sx={{ minWidth: 120 }} />,
      <InstanceSlot key='nav-2' sx={{ minWidth: 120 }} />,
      <InstanceSlot key='nav-3' sx={{ minWidth: 120 }} />,
    ],
    toolbar: [
      <InstanceSlot key='tool-1' sx={{ minWidth: 80 }} />,
      <InstanceSlot key='tool-2' sx={{ minWidth: 40 }} />,
      <InstanceSlot key='tool-3' sx={{ minWidth: 40 }} />,
    ],
  },
};
