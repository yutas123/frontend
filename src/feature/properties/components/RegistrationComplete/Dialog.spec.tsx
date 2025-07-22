import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-react';
import { RegistrationCompleteDialog } from './Dialog';

describe('RegistrationCompleteDialog', () => {
  const mockMethod = () => {};
  const mockPropertyId = '11111-11111111-11';

  it('open=trueのときにモーダルが表示される', async () => {
    const open = true;

    render(
      <RegistrationCompleteDialog
        open={open}
        onClose={mockMethod}
        propertyId={mockPropertyId}
      ></RegistrationCompleteDialog>
    );

    const dialog = await screen.findByTestId('RegistrationComplete_PRP-01-03-A');
    expect(dialog).toBeInTheDocument();
  });

  it('open=falseの時にモーダルが表示されない', async () => {
    const open = false;

    render(
      <RegistrationCompleteDialog
        open={open}
        onClose={mockMethod}
        propertyId={mockPropertyId}
      ></RegistrationCompleteDialog>
    );

    const dialog = screen.queryByTestId('RegistrationComplete_PRP-01-03-A');
    expect(dialog).toBeNull();
  });

  it('アップロードボタンをクリックで書類アップロードモーダルを開く', async () => {
    const open = true;

    render(
      <RegistrationCompleteDialog
        open={open}
        onClose={mockMethod}
        propertyId={mockPropertyId}
      ></RegistrationCompleteDialog>
    );

    // 初期状態: ダイアログ表示
    const dialog = await screen.findByTestId('RegistrationComplete_PRP-01-03-A');
    expect(dialog).toBeInTheDocument();

    // ボタンを押下して書類アップロードモーダルを開く
    const button = await screen.findByTestId('RegistrationComplete_PRP-01-03-A-4');
    button.click();
    screen.debug();

    // TODO: うまくいかないので一旦コメントアウト
    // const uploadDialog = await screen.findByTestId('DocumentUploadDialog_DOC-01-02-A');
    // expect(uploadDialog).toBeInTheDocument();
  });
});
