import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  AccordionDetails,
  AccordionSummary,
  accordionClasses,
  Box,
  boxClasses,
  Accordion as MuiAccordion,
  Typography,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import {
  componentSet as accordionComponentSet,
  type GroupItemProps,
  type ItemProps,
} from '@/shared/storybook/constants/accordion';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof MuiAccordion> = {
  title: 'MUI/Accordion',
  component: MuiAccordion,
  parameters: {
    ...createMuiParameters('accordion'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
type GroupItemStory = StoryObj<Meta<GroupItemProps>>;

const AccordionWrapper = (props: ItemProps) => {
  const { defaultExpanded, disabled, firstOfType, lastOfType } = props;
  return (
    <MuiAccordion
      square={!firstOfType || !lastOfType}
      defaultExpanded={defaultExpanded}
      disabled={disabled}
      elevation={1}
      sx={{
        [`&.${accordionClasses.root}`]: {
          /**
           * firstOfTypeまたはlastOfTypeの判定はCSS SelectorのfirstOfTypeまたはlastOfTypeの判定をするので、
           * 強制的に角丸にするCSSを追加する。
           * デフォルトは 4px になりますが、バージョンアップによって変更される可能性があります。
           */
          ...(firstOfType && {
            borderTopLeftRadius: 4,
            borderTopRightRadius: 4,
          }),
          ...(lastOfType && {
            borderBottomLeftRadius: 4,
            borderBottomRightRadius: 4,
          }),
        },
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography component='span' sx={{ width: '33%', flexShrink: 0 }}>
          Typography
        </Typography>
        <Typography component='span' sx={{ color: 'text.secondary' }}>
          Typography
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <InstanceSlot />
      </AccordionDetails>
    </MuiAccordion>
  );
};

const AccordionTemplate: Story['render'] = (args) => (
  <ComponentSetTable
    componentSet={accordionComponentSet}
    RenderComponent={AccordionWrapper}
    args={args}
    sx={{
      [`& > .${boxClasses.root}`]: {
        minWidth: '600px',
      },
    }}
  />
);

export const Accordion: Story = {
  args: { defaultExpanded: false, disabled: false },
  render: AccordionTemplate,
};

/**
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/material-ui/react-accordion/#controlled-accordion
 */
const AccordionGroupWrapper: React.FC<GroupItemProps> = (props) => {
  const { disabled, accordionCount } = props;
  return (
    <Box sx={{ minWidth: '600px' }}>
      {Array.from({ length: accordionCount }).map((_, i) => (
        <MuiAccordion key={i} defaultExpanded={false} disabled={disabled} elevation={1}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography component='span' sx={{ width: '33%', flexShrink: 0 }}>
              Typography
            </Typography>
            <Typography component='span' sx={{ color: 'text.secondary' }}>
              Typography
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <InstanceSlot />
          </AccordionDetails>
        </MuiAccordion>
      ))}
    </Box>
  );
};

const AccordionGroupTemplate: GroupItemStory['render'] = (args) => (
  <AccordionGroupWrapper disabled={args.disabled} accordionCount={args.accordionCount} />
);

export const AccordionGroup: GroupItemStory = {
  args: {
    disabled: false,
    accordionCount: 3,
  },
  argTypes: {
    disabled: {
      control: { type: 'boolean' },
      description: 'アコーディオンの無効状態',
    },
    accordionCount: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'アコーディオンの個数',
    },
  },
  render: AccordionGroupTemplate,
};
