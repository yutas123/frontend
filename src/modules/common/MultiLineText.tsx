import type React from 'react';

interface MultiLineTextProps {
  text: string;
  className?: string;
}

/**
 * 改行文字(\n)をHTMLの改行タグ(<br />)に変換するコンポーネント
 * @param text - 改行文字を含む文字列
 * @param className - CSSクラス名
 */
const MultiLineText: React.FC<MultiLineTextProps> = ({ text, className }) => {
  return (
    <span className={className}>
      {text.split('\n').map((line, index, array) => (
        <span key={line.length > 0 ? line : `empty-${index}`}>
          {line}
          {index < array.length - 1 && <br />}
        </span>
      ))}
    </span>
  );
};

export default MultiLineText;