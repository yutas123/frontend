import { waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-react';
import { RegistrationCompleteDialog } from './Dialog';

describe('RegistrationCompleteDialog', () => {
  const mockMethod = () => {};
  it('open=trueのときにモーダルが表示される', async () => {
    const open = true;

    const { container } = render(
      <RegistrationCompleteDialog open={open} onClose={mockMethod} propertyId={''}></RegistrationCompleteDialog>
    );

    // expect(
    //   container.querySelector('[data-id-spec="RegistrationComplete_PRP-01-03-A"]') as HTMLElement
    // ).toBeInTheDocument();

    // await expect
    //   .poll(
    //     () => container.querySelector('[data-id-spec="RegistrationComplete_PRP-01-03-A"].MuiDialog-root') as HTMLElement
    //   )
    //   .toBeInTheDocument();

    await new Promise((resolve) => setTimeout(resolve, 350));

    await vi.waitFor(() => {
      expect(
        container.querySelector('[data-id-spec="RegistrationComplete_PRP-01-03-A"].MuiDialog-root') as HTMLElement
      ).toBeInTheDocument();
    });
  });

  it('open=falseの時にモーダルが表示されない', async () => {
    const open = false;

    const { container } = render(
      <RegistrationCompleteDialog open={open} onClose={mockMethod} propertyId={''}></RegistrationCompleteDialog>
    );

    expect(
      container.querySelector('[data-id-spec="RegistrationComplete_PRP-01-03-A"].MuiDialog-root') as HTMLElement
    ).toBeNull();
  });

  it('アップロードボタンをクリックで書類アップロードモーダルを開く', async () => {
    const open = true;

    const { container } = render(
      <RegistrationCompleteDialog open={open} onClose={mockMethod} propertyId={''}></RegistrationCompleteDialog>
    );

    // 初期状態: ダイアログ表示
    const dialog = container.querySelector('[data-id-spec="RagistrationComplete_PRP-01-03-A"]') as HTMLElement;
    await expect.element(dialog).toBeInTheDocument();

    // ボタンを押下して書類アップロードモーダルを開く
    const button = container.querySelector('[data-id-spec="RagistrationComplete_PRP-01-03-A-4"]') as HTMLElement;
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 350));

    // 書類アップロードモーダルが描画されるまでポーリング
    await expect
      .poll(() => container.querySelector('[data-id-spec="DocumentUploadDialog_DOC-01-02-A]'))
      .toBeInTheDocument();
  });
});
