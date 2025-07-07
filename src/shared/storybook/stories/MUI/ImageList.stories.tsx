import { Info as InfoIcon } from '@mui/icons-material';
import { IconButton, ImageList, ImageListItem, ImageListItemBar, type ImageListItemBarProps } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Image from 'next/image';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { componentSet } from '@/shared/storybook/constants/imageListItemBar';
import { createMuiParameters } from '@/shared/storybook/constants/mui';

const meta: Meta<typeof ImageList> = {
  title: 'MUI/ImageList',
  component: ImageList,
  parameters: {
    ...createMuiParameters('imageList'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * 公式サンプルのコードを参考
 * @see https://mui.com/material-ui/react-image-list/#image-list-with-title-bars
 */
const ImageListItemBarComponent: React.FC<ImageListItemBarProps> = (props) => (
  <ImageListItem sx={{ width: 240, height: 280 }}>
    <Image
      src={
        'data:image/svg+xml;base64,' +
        btoa(
          '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="280"><rect width="100%" height="100%" fill="#000000" opacity="0.04"/></svg>'
        )
      }
      alt='Sample Image'
      loading='lazy'
      width={240}
      height={280}
    />
    <ImageListItemBar
      title='{Title}'
      subtitle='{Subtitle}'
      actionIcon={
        <IconButton
          sx={(theme) => ({
            color: theme.palette.common.white,
          })}
        >
          <InfoIcon />
        </IconButton>
      }
      {...props}
    />
  </ImageListItem>
);

const ImageListItemBarTemplate: Story['render'] = () => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={ImageListItemBarComponent} />
);

export const ItemBar: Story = {
  render: ImageListItemBarTemplate,
};
