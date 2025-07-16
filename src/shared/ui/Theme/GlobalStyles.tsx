import { GlobalStyles as MaterialIconsGlobalStyles } from '@mui/material';
import { pickersInputBaseClasses } from '@mui/x-date-pickers';

const GlobalStyles = () => {
  return (
    <MaterialIconsGlobalStyles
      styles={(theme) => ({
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
        [`& .${pickersInputBaseClasses.root}`]: {
          backgroundColor: theme.palette.blueGrey[50],
        },
      })}
    />
  );
};

export default GlobalStyles;
