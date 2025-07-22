import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { RegistrationCompleteDialog } from './Dialog';

// 依存コンポーネントのモック
vi.mock('@/feature/documentUpload/components/Button', () => ({
  DocumentUploadButton: ({ children, variant, onClick, propertyId }: any) => (
    <button 
      data-testid="document-upload-button" 
      data-property-id={propertyId}
      data-variant={variant}
      onClick={onClick}
    >
      {children}
    </button>
  ),
}));

vi.mock('@/feature/documentUpload/hooks/useDialog', () => ({
  DocumentUploadDialogProvider: ({ children }: any) => <div data-testid="document-upload-provider">{children}</div>,
}));

describe('RegistrationCompleteDialog', () => {
  const defaultProps = {
    open: true,
    onClose: vi.fn(),
    propertyId: 'test-property-id',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('ダイアログが開いた時に正しく表示される', async () => {
    const { container } = render(<RegistrationCompleteDialog {...defaultProps} />);

    // ダイアログの内容が表示される
    expect(container.textContent).toContain('物件登録が完了しました');
    expect(container.textContent).toContain('解析書類がある場合、続けて書類をアップロードできます。アップロードをしますか？');
    
    // ボタンが表示される
    expect(container.textContent).toContain('スキップ');
    expect(container.textContent).toContain('アップロード');
  });

  it('ダイアログが閉じている時は表示されない', async () => {
    const { container } = render(
      <RegistrationCompleteDialog 
        {...defaultProps}
        open={false}
      />
    );

    // ダイアログの内容が表示されない
    expect(container.textContent).not.toContain('物件登録が完了しました');
  });

  it('スキップボタンをクリックするとonCloseが呼ばれる', async () => {
    const mockOnClose = vi.fn();
    const { container } = render(
      <RegistrationCompleteDialog 
        {...defaultProps}
        onClose={mockOnClose}
      />
    );

    // スキップボタンをクリック
    const skipButton = Array.from(container.querySelectorAll('button')).find(
      button => button.textContent === 'スキップ'
    );
    
    if (skipButton) {
      skipButton.click();
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    }
  });

  it('DocumentUploadButtonに正しいpropsが渡される', async () => {
    const { container } = render(<RegistrationCompleteDialog {...defaultProps} />);

    // DocumentUploadButtonが正しいpropsで呼ばれている
    const uploadButton = container.querySelector('[data-testid="document-upload-button"]');
    expect(uploadButton).toBeInTheDocument();
    expect(uploadButton?.getAttribute('data-property-id')).toBe('test-property-id');
    expect(uploadButton?.getAttribute('data-variant')).toBe('contained');
    expect(uploadButton?.textContent).toBe('アップロード');
  });

  it('DocumentUploadDialogProviderでラップされている', async () => {
    const { container } = render(<RegistrationCompleteDialog {...defaultProps} />);

    // DocumentUploadDialogProviderが存在する
    const provider = container.querySelector('[data-testid="document-upload-provider"]');
    expect(provider).toBeInTheDocument();
  });

  it('異なるpropertyIdで正しく動作する', async () => {
    const { container } = render(
      <RegistrationCompleteDialog 
        {...defaultProps}
        propertyId="different-property-id"
      />
    );

    // 異なるpropertyIdが正しく渡される
    const uploadButton = container.querySelector('[data-testid="document-upload-button"]');
    expect(uploadButton?.getAttribute('data-property-id')).toBe('different-property-id');
  });

  it('ダイアログのレイアウトが正しく設定されている', async () => {
    const { container } = render(<RegistrationCompleteDialog {...defaultProps} />);

    // Dialogが存在する
    const dialog = container.querySelector('.MuiDialog-root');
    expect(dialog).toBeInTheDocument();
    
    // DialogContentが存在する
    const dialogContent = container.querySelector('.MuiDialogContent-root');
    expect(dialogContent).toBeInTheDocument();
    
    // DialogActionsが存在する
    const dialogActions = container.querySelector('.MuiDialogActions-root');
    expect(dialogActions).toBeInTheDocument();
  });

  it('アップロードボタンのクリックでonCloseが呼ばれる（onClickCaptureの効果）', async () => {
    const mockOnClose = vi.fn();
    const { container } = render(
      <RegistrationCompleteDialog 
        {...defaultProps}
        onClose={mockOnClose}
      />
    );

    // アップロードボタンをクリック
    const uploadButton = container.querySelector('[data-testid="document-upload-button"]');
    if (uploadButton) {
      uploadButton.click();
      
      // onClickCaptureによってonCloseが呼ばれる
      expect(mockOnClose).toHaveBeenCalledTimes(1);
    }
  });
});