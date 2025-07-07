import { ChevronRight as ChevronRightIcon, Star as StarIcon } from '@mui/icons-material';
import { Link, Breadcrumbs as MuiBreadcrumbs } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type React from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { type BreadcrumbsExtraProps, componentSet } from '@/shared/storybook/constants/breadcrumbs';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiBreadcrumbs> = {
  title: 'MUI/Breadcrumbs',
  component: MuiBreadcrumbs,
  parameters: {
    ...createMuiParameters('breadcrumbs'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/material-ui/react-breadcrumbs/#breadcrumbs-with-icons
 */
const BreadcrumbsTemplate: React.FC<BreadcrumbsExtraProps> = ({ hasIcon, ...props }) => {
  const breadcrumbCount = 3;
  const separator = props.itemType === 'icon' ? <ChevronRightIcon /> : '/';
  return (
    <MuiBreadcrumbs {...props} separator={separator}>
      {Array.from({ length: breadcrumbCount }, (_, index) => (
        <Link key={index} href='#' color='inherit' underline='hover' sx={{ display: 'flex', alignItems: 'center' }}>
          {hasIcon && <StarIcon sx={{ mr: 0.5 }} fontSize='inherit' />}
          Link
        </Link>
      ))}
    </MuiBreadcrumbs>
  );
};

const Template: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={BreadcrumbsTemplate} args={args} />
);

export const Breadcrumbs: Story = {
  render: Template,
};
