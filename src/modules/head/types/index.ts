import type { DetailedHTMLProps, HTMLAttributes, MetaHTMLAttributes } from 'react';

export type Meta = DetailedHTMLProps<MetaHTMLAttributes<HTMLMetaElement>, HTMLMetaElement>;
export type Title = DetailedHTMLProps<HTMLAttributes<HTMLTitleElement>, HTMLTitleElement>;

export interface MetaTag {
  name: string;
  content: string;
}

export interface HeadState {
  title?: string;
  metas?: MetaTag[];
}
