'use client';

import { ArrowDropDown, Check, Language } from '@mui/icons-material';
import { Button, Menu, MenuItem, Typography } from '@mui/material';
import type React from 'react';
import { useState } from 'react';

/**
 * 利用可能な言語のリスト
 */
const languages = [
  { code: '', name: 'Language' },
  { code: 'ja', name: '日本語' },
  { code: 'en', name: 'English' },
] as const;

/**
 * 言語切り替えメニューボタンコンポーネント
 * ナビゲーションバーで使用される多言語対応の言語選択UI
 */
type LanguageOption = (typeof languages)[number];

const LanguageMenuButton = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(languages[0]); // デフォルトは日本語
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageSelect = (language: LanguageOption) => {
    setSelectedLanguage(language);
    // TODO: 実際の言語切り替えロジックをここに実装
    console.log('言語を切り替えました:', language);
    handleClose();
  };

  return (
    <>
      <Button startIcon={<Language />} endIcon={<ArrowDropDown />} onClick={handleClick} sx={{ color: 'common.white' }}>
        {/* TODO: Font size caption_Regular */}
        <Typography variant='body2' sx={{ display: { xs: 'none', sm: 'block' } }}>
          {selectedLanguage.name}
        </Typography>
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock={true}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {languages.map((language) => (
          <MenuItem
            key={language.code}
            onClick={() => handleLanguageSelect(language)}
            selected={selectedLanguage.code === language.code}
          >
            <Typography variant='body2' sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {language.name}
            </Typography>
            {selectedLanguage.code === language.code && <Check sx={{ fontSize: 18, color: 'primary.main' }} />}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageMenuButton;
