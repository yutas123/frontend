import { create } from 'zustand';
import type { HeadState, MetaTag } from '../types';

/**
 * Head状態管理store
 * @description title・meta要素の状態とactions
 */
interface HeadStore extends HeadState {
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  addMeta: (meta: MetaTag) => void;
  updateMeta: (name: string, content: string) => void;
  removeMeta: (name: string) => void;
  updateHead: (meta: Partial<HeadState>) => void;
  reset: () => void;
}

const defaultState: HeadState = {
  title: '',
  metas: [{ name: 'description', content: 'ここにmeta descriptionが入ります' }],
};

export const useHeadStore = create<HeadStore>((set) => ({
  ...defaultState,

  setTitle: (title) => set({ title }),

  setDescription: (description) =>
    set((state) => ({
      ...state,
      metas: (state.metas || []).map((meta) =>
        meta.name === 'description' ? { ...meta, content: description } : meta
      ),
    })),

  addMeta: (meta) =>
    set((state) => ({
      ...state,
      metas: [...(state.metas || []), meta],
    })),

  updateMeta: (name, content) =>
    set((state) => ({
      ...state,
      metas: (state.metas || []).map((meta) => (meta.name === name ? { ...meta, content } : meta)),
    })),

  removeMeta: (name) =>
    set((state) => ({
      ...state,
      metas: (state.metas || []).filter((meta) => meta.name !== name),
    })),

  updateHead: (meta) => set((state) => ({ ...state, ...meta })),

  reset: () => set(defaultState),
}));
