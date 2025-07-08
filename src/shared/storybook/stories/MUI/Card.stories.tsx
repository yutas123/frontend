import { Star as StarIcon } from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  IconButton,
  Card as MuiCard,
  CardActions as MuiCardActions,
  type CardActionsProps as MuiCardActionsProps,
  CardContent as MuiCardContent,
  type CardContentProps as MuiCardContentProps,
  CardHeader as MuiCardHeader,
  type CardHeaderProps as MuiCardHeaderProps,
  CardMedia as MuiCardMedia,
  type CardMediaProps as MuiCardMediaProps,
  Stack,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import {
  componentSet as CardElementsBundledComponentSet,
  type CardElementsBundledProps,
} from '@/shared/storybook/constants/CardElementsBundled';
import { type CardComponentProps, componentSet as cardComponentSet } from '@/shared/storybook/constants/card';
import {
  type CardActionsComponentProps,
  componentSet as cardActionsComponentSet,
} from '@/shared/storybook/constants/cardActions';
import {
  type CardHeaderComponentProps,
  componentSet as cardHeaderComponentSet,
} from '@/shared/storybook/constants/cardHeader';
import {
  type CardMediaComponentProps,
  componentSet as CardMediaComponentSet,
} from '@/shared/storybook/constants/cardMedia';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiCard> = {
  title: 'MUI/Card',
  component: MuiCard,
  parameters: {
    ...createMuiParameters('card'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
type CardHeaderStory = StoryObj<Meta<MuiCardHeaderProps>>;
type CardActionsStory = StoryObj<Meta<MuiCardActionsProps>>;
type CardContentStory = StoryObj<Meta<MuiCardContentProps>>;
type CardMediaStory = StoryObj<Meta<MuiCardMediaProps>>;

/**
 * CardHeader
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/material-ui/react-card/#RecipeReviewCard.tsx
 * Muiでavatarとtitle・subheaderのfont sizeの関係について
 * avatarなし： title - h5, subheader - body2
 * avatarあり： title,subheader -body2
 * fontsize変更したい場合、slotProps.title,subheader を使用
 */

const CardHeaderWrapper: React.FC<CardHeaderComponentProps> = (props) => {
  const { showAvatar, showSubheader, showAction, ...headerProps } = props;
  return (
    <MuiCardHeader
      {...headerProps}
      sx={{
        minWidth: '320px',
        height: '63px',
        '& .MuiCardHeader-content': {
          textAlign: 'left',
        },
      }}
      avatar={showAvatar && <Avatar>OP</Avatar>}
      action={
        showAction ? (
          <IconButton>
            <StarIcon />
          </IconButton>
        ) : undefined
      }
      title={props.title}
      subheader={showSubheader && props.subheader}
    ></MuiCardHeader>
  );
};

const CardHeaderTemplate: CardHeaderStory['render'] = (args) => (
  <ComponentSetTable componentSet={cardHeaderComponentSet} RenderComponent={CardHeaderWrapper} args={args} />
);

export const CardHeader: CardHeaderStory = {
  args: { title: '{Header}', subheader: '{subheader}' },
  render: CardHeaderTemplate,
};

//CardActions
const CardActionsWrapper: React.FC<CardActionsComponentProps> = (props) => {
  const { showAction1, showAction2, showAction3, ...actionsprops } = props;
  return (
    <MuiCardActions {...actionsprops}>
      {showAction1 && <Button sx={{ textTransform: 'none' }}>Action1</Button>}
      {showAction2 && <Button sx={{ textTransform: 'none' }}>Action2</Button>}
      {showAction3 && <Button sx={{ textTransform: 'none' }}>Action3</Button>}
    </MuiCardActions>
  );
};

const CardActionsTemplate: CardActionsStory['render'] = (args) => (
  <ComponentSetTable
    componentSet={cardActionsComponentSet}
    RenderComponent={CardActionsWrapper}
    args={args}
    sx={{
      justifyItems: 'start',
    }}
  />
);

export const CardActions: CardActionsStory = {
  args: { disableSpacing: false },
  render: CardActionsTemplate,
};

//CardContent
const CardContentWrapper = (props: React.ComponentProps<typeof MuiCardContent>) => {
  return (
    <MuiCardContent
      {...props}
      sx={{
        width: '100%',
        minWidth: '320px',
      }}
    >
      <InstanceSlot />
    </MuiCardContent>
  );
};

const CardContentTemplate: CardContentStory['render'] = (args) => <CardContentWrapper {...args} />;

export const CardContent: CardContentStory = {
  render: CardContentTemplate,
};

//CardMedia
const CardMediaWrapper: React.FC<CardMediaComponentProps> = (props) => {
  const cardMediaSx = props.aspectRatio === '4x3' ? { aspectRatio: '4 / 3' } : { aspectRatio: '16 / 9' };
  return (
    <MuiCardMedia
      component='img'
      image='https://mui.com/static/images/cards/contemplative-reptile.jpg'
      sx={{
        ...cardMediaSx,
      }}
    ></MuiCardMedia>
  );
};

const CardMediaTemplate: CardMediaStory['render'] = (args) => (
  <ComponentSetTable
    componentSet={CardMediaComponentSet}
    RenderComponent={CardMediaWrapper}
    args={args}
    sx={{
      maxWidth: '320px',
    }}
  />
);

export const CardMedia: CardMediaStory = {
  render: CardMediaTemplate,
};

//CardElementBundle

const CardElementsBundledItem: React.FC<CardElementsBundledProps> = (props) => {
  const { cardContent, cardHeader, cardActions, cardMedia } = props;
  return (
    <>
      {cardMedia && <CardMediaWrapper aspectRatio='4x3' />}
      {cardHeader && <CardHeaderWrapper title='{Header}' />}
      {cardContent && <CardContentWrapper />}
      {cardActions && <CardActionsWrapper showAction1 showAction2 />}
    </>
  );
};

const CardElementsBundledWrapper: React.FC<CardElementsBundledProps> = (props) => {
  return (
    <Stack direction='column'>
      <CardElementsBundledItem {...props} />
    </Stack>
  );
};

const CardElementsBundledTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={CardElementsBundledComponentSet}
    RenderComponent={CardElementsBundledWrapper}
    args={args}
    sx={{
      minWidth: '600px',
    }}
  />
);

export const CardElementsBundled: Story = {
  render: CardElementsBundledTemplate,
};

//Card
const CardWrapper: React.FC<CardComponentProps> = (props) => {
  const { blank, smallScreen, ...cardProps } = props;
  const smallScreenSx = smallScreen ? { width: '444px' } : { width: '600px' };

  if (blank) {
    return (
      <Box sx={smallScreenSx}>
        <CardContentWrapper />
      </Box>
    );
  }

  return (
    <MuiCard {...cardProps} sx={smallScreenSx}>
      <CardElementsBundledItem cardHeader cardActions cardContent />
    </MuiCard>
  );
};
const CardTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={cardComponentSet} RenderComponent={CardWrapper} args={args} />
);

export const Card: Story = {
  args: { raised: false },
  render: CardTemplate,
};
