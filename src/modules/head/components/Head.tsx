'use client';

import type { ReactElement, ReactNode } from 'react';
import { Children, cloneElement, isValidElement } from 'react';
import { useHeadStore } from '../stores/useHeadStore';
import type { Meta, Title } from '../types';

/**
 * SSR対応のHead管理コンポーネント
 * @description childrenからtitle・meta要素を検出し、useHeadStoreの状態変更を動的に反映する
 * @param children - layoutで定義されるデフォルトのtitle・meta要素
 * @returns <head>要素とenhanceされた子要素
 */
export const Head = ({ children }: { children: ReactNode }) => {
  const { title, metas } = useHeadStore();

  const enhancedChildren = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;

    if (child.type === 'title') {
      const titleElement = child as ReactElement<Title>;
      return cloneElement(titleElement, {
        ref: (el: HTMLTitleElement | null) => {
          if (el && title) {
            el.textContent = title;
          }
        },
        children: title || titleElement.props.children,
      });
    }

    if (child.type === 'meta') {
      const metaElement = child as ReactElement<Meta>;
      const metaName = metaElement.props.name;
      if (metaName) {
        const storeMeta = (metas || []).find((meta) => meta.name === metaName);
        return cloneElement(metaElement, {
          ref: (el: HTMLMetaElement | null) => {
            if (el && storeMeta?.content) {
              el.setAttribute('content', storeMeta.content);
            }
          },
          content: storeMeta?.content || metaElement.props.content,
        });
      }
    }

    return child;
  });

  // biome-ignore lint/style/noHeadElement: Layoutで必要のClient用のHeadコンポーネント
  return <head>{enhancedChildren}</head>;
};
