import PersonIcon from '@mui/icons-material/Person';
import { Avatar as MuiAvatar, AvatarGroup as MuiAvatarGroup } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Badge from '@/shared/storybook/components/Badge';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import {
  type AvatarExtendedProps,
  type AvatarGroupExtendedProps,
  avatarGroupComponentSet,
  componentSet,
} from '@/shared/storybook/constants/avatar';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiAvatar> = {
  title: 'MUI/Avatar',
  component: MuiAvatar,
  parameters: {
    ...createMuiParameters('avatar'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const AvatarWrapper: React.FC<AvatarExtendedProps> = (props) => {
  return (
    <MuiAvatar
      {...props}
      sx={{
        width: props.size.width,
        height: props.size.height,
        fontSize: props.size.fontSize,
      }}
      src={props.type === 'Image' ? 'https://mui.com/static/images/avatar/1.jpg' : undefined}
    >
      {props.type === 'Text' && 'OP'}
      {props.type === 'Icon' && <PersonIcon sx={{ fontSize: props.size.iconSize }} />}
    </MuiAvatar>
  );
};

const AvatarTemplateWrapper: React.FC<AvatarExtendedProps> = (props) => {
  if (props.badge) {
    return (
      <Badge overlap='circular' anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} variant='dot'>
        <AvatarWrapper {...props} />
      </Badge>
    );
  } else {
    return <AvatarWrapper {...props} />;
  }
};

const AvatarTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={AvatarTemplateWrapper} args={args} />
);
export const Avatar: Story = {
  render: AvatarTemplate,
};

const AvatarGroupTemplateWrapper: React.FC<AvatarGroupExtendedProps> = (props) => {
  return (
    <MuiAvatarGroup
      {...props}
      max={props.count}
      spacing={props.spacing}
      sx={{
        '& .MuiAvatarGroup-avatar': {
          width: props.size.width,
          height: props.size.height,
          fontSize: props.size.fontSize,
        },
      }}
    >
      {Array.from({ length: props.count + 2 }).map((_, index) => (
        <AvatarWrapper key={`AvatarWrapper-${index}`} badge={false} variant='circular' type='Icon' size={props.size} />
      ))}
    </MuiAvatarGroup>
  );
};

const AvatarGroupTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={avatarGroupComponentSet} RenderComponent={AvatarGroupTemplateWrapper} args={args} />
);

export const AvatarGroup: Story = {
  render: AvatarGroupTemplate,
};
