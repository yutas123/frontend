import { createStore } from 'zustand';
import type { DocumentItemResponse, SearchDocumentsQuery } from '@/feature/documents/types/documents';

export interface DocumentsStore {
  // 検索結果
  documents: DocumentItemResponse[];
  setDocuments: (documents: DocumentItemResponse[]) => void;

  // 検索パラメータ
  searchParams: SearchDocumentsQuery | null;
  setSearchParams: (params: SearchDocumentsQuery) => void;

  // ローディング状態
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;

  // エラー状態
  error: string | null;
  setError: (error: string | null) => void;

  // 現在のディレクトリ
  currentDirectory: string;
  setCurrentDirectory: (directory: string) => void;

  // 検索結果のクリア
  clearDocuments: () => void;
}

export const createDocumentsStore = () =>
  createStore<DocumentsStore>((set) => ({
    // 検索結果
    documents: [],
    setDocuments: (documents: DocumentItemResponse[]) => set({ documents }),

    // 検索パラメータ
    searchParams: null,
    setSearchParams: (params: SearchDocumentsQuery) => set({ searchParams: params }),

    // ローディング状態
    isLoading: false,
    setIsLoading: (loading: boolean) => set({ isLoading: loading }),

    // エラー状態
    error: null,
    setError: (error: string | null) => set({ error }),

    // 現在のディレクトリ
    currentDirectory: '/',
    setCurrentDirectory: (directory: string) => set({ currentDirectory: directory }),

    // 検索結果のクリア
    clearDocuments: () =>
      set({
        documents: [],
        searchParams: null,
        error: null,
      }),
  }));
