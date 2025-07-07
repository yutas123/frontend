import StarIcon from '@mui/icons-material/Star';
import { Box, Tab as MuiTab, Tabs as MuiTabs } from '@mui/material';
import type { TabsProps } from '@mui/material/Tabs';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import * as React from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet, type TabItemProps, tabsComponentSet } from '@/shared/storybook/constants/tabs';

const meta: Meta<typeof MuiTabs> = {
  title: 'MUI/Tabs',
  component: MuiTabs,
  parameters: {
    ...createMuiParameters('formElements'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * <Tab>
 * 色の調整は公式サイトを参照
 * @see https://mui.com/material-ui/react-tabs/#colored-tab
 */
const TabItem: React.FC<TabItemProps> = (props) => {
  const { icon, tabColor, iconPosition, text, active, orientation, disabled } = props;

  return (
    <MuiTabs value={!active && 0} orientation={orientation} textColor={tabColor} indicatorColor={tabColor}>
      <MuiTab
        value={!active && 0}
        icon={icon ? <StarIcon /> : undefined}
        label={text ? 'Tab' : undefined}
        iconPosition={iconPosition}
        disabled={disabled}
      />
    </MuiTabs>
  );
};

const TabTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={TabItem} args={args} />
);

export const Tab: Story = {
  args: {},
  render: TabTemplate,
};

// <Tabs>
const TabsItem: React.FC<TabsProps> = (props) => {
  const { scrollButtons, visibleScrollbar, variant, orientation } = props;
  const [value, setValue] = React.useState(0);
  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box>
      <MuiTabs
        scrollButtons={scrollButtons}
        visibleScrollbar={visibleScrollbar}
        variant={variant}
        orientation={orientation}
        value={value}
        onChange={handleChange}
        sx={{ maxWidth: 250, maxHeight: 200 }}
      >
        <MuiTab icon={<StarIcon />} label={'Tab'} iconPosition={'start'} />
        <MuiTab icon={<StarIcon />} label={'Tab'} iconPosition={'start'} />
        <MuiTab icon={<StarIcon />} label={'Tab'} iconPosition={'start'} />
      </MuiTabs>
    </Box>
  );
};

const TabsTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={tabsComponentSet} RenderComponent={TabsItem} args={args} />
);

export const Tabs: Story = {
  args: {},
  render: TabsTemplate,
};
