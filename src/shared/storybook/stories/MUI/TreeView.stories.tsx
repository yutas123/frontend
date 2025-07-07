import { SimpleTreeView as MuiSimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem as MuiTreeItem, type TreeItemProps } from '@mui/x-tree-view/TreeItem';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { componentSet } from '@/shared/storybook/constants/treeView';

type TreeItemWrapperProps = {
  spacing: boolean;
  disabled: TreeItemProps['disabled'];
  state: boolean;
  selected: boolean;
};

const meta: Meta<typeof MuiTreeItem> = {
  title: 'MUI/Tree Item',
  component: MuiTreeItem,
  parameters: {
    ...createMuiParameters('treeView'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
/**
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/x/react-tree-view/simple-tree-view/selection/#ControlledSelection.tsx
 * ※サンプルコードにあるSimpleTreeViewのselectedItemsを利用
 * @see https://mui.com/x/react-tree-view/simple-tree-view/items/#DisabledJSXItem.tsx
 * ※サンプルコードにあるTreeItemのprops disabledを利用
 * @see https://mui.com/x/react-tree-view/tree-item-customization/#ItemChildrenIndentationProp.tsx
 * ※サンプルコードにあるitemChildrenIndentationプロパティを利用し、ネストされた項目のインデント(余白)を変更
 */

const TREE_ITEM_LABEL = 'item';

const TreeItemWrapper = (props: TreeItemWrapperProps) => {
  const { spacing, disabled, state, selected } = props;
  const treeItemId = 'item';
  const treeItemChildId = 'itemChild';

  return (
    <MuiSimpleTreeView
      expandedItems={state ? [treeItemId] : ['']}
      defaultSelectedItems={selected ? treeItemId : ''}
      itemChildrenIndentation={spacing ? 24 : 0}
    >
      {state === undefined ? (
        <MuiTreeItem itemId={treeItemId} disabled={disabled} label={TREE_ITEM_LABEL}></MuiTreeItem>
      ) : (
        <>
          <MuiTreeItem itemId={treeItemId} disabled={disabled} label={TREE_ITEM_LABEL}>
            <MuiTreeItem itemId={treeItemChildId} label={TREE_ITEM_LABEL} />
          </MuiTreeItem>
        </>
      )}
    </MuiSimpleTreeView>
  );
};

const TreeViewTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={componentSet} RenderComponent={TreeItemWrapper} args={args} />
);

export const TreeItem: Story = {
  render: TreeViewTemplate,
};

const treeItems = [
  {
    id: 'item1',
    label: TREE_ITEM_LABEL,
    children: [
      {
        id: 'item1-1',
        label: TREE_ITEM_LABEL,
      },
      {
        id: 'item1-2',
        label: TREE_ITEM_LABEL,
      },
      {
        id: 'item1-3',
        label: TREE_ITEM_LABEL,
      },
    ],
  },
  {
    id: 'item2',
    label: TREE_ITEM_LABEL,
    children: [
      {
        id: 'item2-1',
        label: TREE_ITEM_LABEL,
      },
    ],
  },
  {
    id: 'item3',
    label: TREE_ITEM_LABEL,
    children: [
      {
        id: 'item3-1',
        label: TREE_ITEM_LABEL,
      },
    ],
  },
];

export const TreeView: Story = {
  render: () => (
    <MuiSimpleTreeView expandedItems={['item1']}>
      {treeItems.map((parent) => (
        <MuiTreeItem key={parent.id} itemId={parent.id} label={parent.label}>
          {parent.children.map((child) => (
            <MuiTreeItem key={child.id} itemId={child.id} label={child.label} />
          ))}
        </MuiTreeItem>
      ))}
    </MuiSimpleTreeView>
  ),
};
