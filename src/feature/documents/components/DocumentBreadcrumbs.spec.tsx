/*
 * case_id: DOC-01-01-A-1
 * case: パンくずリストに「書類一覧」クリックとルートフォルダで表示更新
 * test_method:
 * 1.`/properties/documents/?property_id=ABC123` を開く
 * 2.「書類一覧」をクリック
 * expected:
 * 1. パンくずリストに「書類一覧」が表示される
 * 2. 「書類一覧」をクリックすると `GET /api/v1/searchDocuments?propertyId=ABC123&currentDirectory=%2F` が呼ばれる
 */

/*
 * case_id: DOC-01-01-A-2
 * case: パンくずリストでフォルダ階層をクリックすると API コールと表示が更新される
 * test_method:
 *   1. 現在のディレクトリが `/contracts/2025` の状態でパンくずの「contracts」をクリック
 * expected:
 *   1. `GET /api/v1/searchDocuments?propertyId=ABC123&currentDirectory=%2Fcontracts` が呼ばれる
 *   2. フォルダ一覧が `/contracts` の内容に切り替わる
 */

import { fireEvent, render, screen } from '@testing-library/react';
// __tests__/DocumentBreadcrumbs.test.tsx
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { DocumentBreadcrumbs } from '../components/DocumentBreadcrumbs';

describe('DocumentBreadcrumbs', () => {
  let onCrumbClick: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    onCrumbClick = vi.fn();
  });

  test('DOC-01-01-A-1: root only shows "書類一覧" and clicking it calls onCrumbClick("/")', () => {
    render(<DocumentBreadcrumbs currentDirectory='/' onCrumbClick={onCrumbClick} />);

    // only the root crumb should appear
    const rootLink = screen.getByRole('button', { name: '書類一覧' });
    expect(rootLink).toBeInTheDocument();
    // nothing else
    expect(screen.queryByText('contracts')).toBeNull();

    fireEvent.click(rootLink);
    expect(onCrumbClick).toHaveBeenCalledTimes(1);
    expect(onCrumbClick).toHaveBeenCalledWith('/');
  });

  test('DOC-01-01-A-2: clicking a parent segment triggers onCrumbClick with its path', () => {
    render(<DocumentBreadcrumbs currentDirectory='/contracts/2025' onCrumbClick={onCrumbClick} />);

    // should render root, 'contracts' (clickable), and '2025' (plain text)
    const root = screen.getByRole('button', { name: '書類一覧' });
    const contracts = screen.getByRole('button', { name: 'contracts' });
    const last = screen.getByText('2025');
    expect(root).toBeInTheDocument();
    expect(contracts).toBeInTheDocument();
    expect(last).toBeInTheDocument();
    // last crumb is not a button
    expect(last.closest('button')).toBeNull();

    fireEvent.click(contracts);
    expect(onCrumbClick).toHaveBeenCalledTimes(1);
    expect(onCrumbClick).toHaveBeenCalledWith('/contracts');
  });
});
