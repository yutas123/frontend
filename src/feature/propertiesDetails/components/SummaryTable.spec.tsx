import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as usePropertyIdModule from '@/feature/properties/hooks/usePropertyId';
import * as usePropertyDetailsModule from '@/feature/propertiesDetails/hooks/usePropertyDetails';
import { SummaryTable } from './SummaryTable';

// テスト用のダミーデータ
const mockSummary = {
  name: 'テスト物件',
  buildingAddress: '東京都渋谷区',
  constructionYear: '2020-01-01',
  designer: '設計事務所ABC',
  zoning: '第一種低層住居専用地域',
  fireProtectionZone: '準防火地域',
  otherZone: 'なし',
  mainUsage: '共同住宅',
  siteArea: 100.5,
  buildingArea: 300.7,
  acquisitionRoute: '仲介',
  evaluationStart: '2023-01-01',
  dealDeadline: '2023-12-31',
  purchaseDate: '2023-06-15',
  note: '備考あり',
  buildingAddressDocumentId: 'doc-1',
  buildingAddressUpdatedAt: '2023-07-01',
  buildingAddressUpdatedBy: '山田 太郎',
};

describe('SummaryTable', () => {
  beforeEach(() => {
    // 共通のusePropertyIdのモック
    vi.spyOn(usePropertyIdModule, 'usePropertyId').mockReturnValue({
      propertyId: 'dummy-id',
    });
  });

  it('ローディング中はスピナーを表示する', () => {
    vi.spyOn(usePropertyDetailsModule, 'usePropertyDetails').mockReturnValue({
      isLoading: true,
      error: null,
      summary: null,
      update: vi.fn(),
    });

    render(<SummaryTable />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('エラーがある場合はエラーメッセージを表示する', () => {
    vi.spyOn(usePropertyDetailsModule, 'usePropertyDetails').mockReturnValue({
      isLoading: false,
      error: 'エラーが発生しました',
      summary: null,
      update: vi.fn(),
    });

    render(<SummaryTable />);
    expect(screen.getByText('エラーが発生しました')).toBeInTheDocument();
  });

  it('summaryデータがない場合は「物件データが見つかりません」と表示される', () => {
    vi.spyOn(usePropertyDetailsModule, 'usePropertyDetails').mockReturnValue({
      isLoading: false,
      error: null,
      summary: null,
      update: vi.fn(),
    });

    render(<SummaryTable />);
    expect(screen.getByText('物件データが見つかりません')).toBeInTheDocument();
  });

  it('summaryデータがある場合、テーブルが正しく表示される', async () => {
    vi.spyOn(usePropertyDetailsModule, 'usePropertyDetails').mockReturnValue({
      isLoading: false,
      error: null,
      summary: mockSummary,
      update: vi.fn(),
    });

    render(<SummaryTable />);

    await waitFor(() => {
      expect(screen.getByText('物件名')).toBeInTheDocument();
      expect(screen.getByText('テスト物件')).toBeInTheDocument();
      expect(screen.getByText('建物住所')).toBeInTheDocument();
      expect(screen.getByText('東京都渋谷区')).toBeInTheDocument();
      expect(screen.getByText('参照箇所')).toBeInTheDocument();
    });
  });
});
