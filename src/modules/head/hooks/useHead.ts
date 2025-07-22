'use client';

import { useEffect, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useHeadStore } from '../stores/useHeadStore';
import type { HeadState } from '../types';

/**
 * Head状態管理hook
 * @description title・meta要素の動的更新を行う
 * @param initialHead - 初期化時に設定するhead要素
 * @returns head状態とactions
 */
export const useHead = (initialHead?: HeadState) => {
  const meta = useHeadStore(
    useShallow((state) => ({
      title: state.title,
      metas: state.metas,
    }))
  );

  const setTitle = useHeadStore((state) => state.setTitle);
  const setDescription = useHeadStore((state) => state.setDescription);
  const addMeta = useHeadStore((state) => state.addMeta);
  const updateMeta = useHeadStore((state) => state.updateMeta);
  const removeMeta = useHeadStore((state) => state.removeMeta);
  const updateHead = useHeadStore((state) => state.updateHead);
  const reset = useHeadStore((state) => state.reset);

  // initialHeadの内容をstableizeする
  const initialHeadStable = useMemo(() => initialHead, [initialHead?.title, JSON.stringify(initialHead?.metas || [])]);

  useEffect(() => {
    if (initialHeadStable) {
      if (initialHeadStable.title) setTitle(initialHeadStable.title);
      if (initialHeadStable.metas) {
        initialHeadStable.metas.forEach((metaItem) => {
          updateMeta(metaItem.name, metaItem.content);
        });
      }
    }
  }, [initialHeadStable, setTitle, updateMeta]);

  return {
    meta,
    setTitle,
    setDescription,
    addMeta,
    updateMeta,
    removeMeta,
    updateHead,
    reset,
  };
};
