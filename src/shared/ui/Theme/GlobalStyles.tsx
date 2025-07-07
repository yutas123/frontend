import { GlobalStyles as MaterialIconsGlobalStyles } from '@mui/material';

const GlobalStyles = () => {
  return (
    <MaterialIconsGlobalStyles
      styles={{
        '.material-icons': {
          fontFamily: 'Material Icons',
          fontWeight: 'normal',
          fontStyle: 'normal',
          fontSize: '24px',
          lineHeight: 1,
          letterSpacing: 'normal',
          textTransform: 'none',
          display: 'inline-block',
          whiteSpace: 'nowrap',
          wordWrap: 'normal',
          direction: 'ltr',
          WebkitFontFeatureSettings: "'liga'",
          WebkitFontSmoothing: 'antialiased',
        },
      }}
    />
  );
};

export default GlobalStyles;
