'use client';

import { createTheme } from '@mui/material/styles';

// Ultraviolet (lavender colourway) mapped onto MUI's palette.
// Hex values are the sRGB equivalents of the oklch tokens in app/tokens.css —
// MUI 5's colour utils cannot parse oklch(), so the JS token layer mirrors them.
const fontDisplay = 'var(--font-outfit), "Outfit", ui-sans-serif, system-ui, sans-serif';
const fontBody = 'var(--font-onest), "Onest", ui-sans-serif, sans-serif';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6b2ae3', // --color-accent
      light: '#d4c7ff', // --color-accent-soft
      dark: '#571dbc', // --color-accent-deep
      contrastText: '#f6f4fb', // --color-accent-ink
    },
    secondary: {
      main: '#2b2636', // --color-ink-2
      light: '#5c5270', // --color-muted
      dark: '#131019', // --color-ink
      contrastText: '#f6f4fb',
    },
    grey: {
      50: '#f6f4fb',
      100: '#f0ecfa',
      200: '#e7e1f6',
      300: '#ded6ef',
      400: '#cec5e1',
      500: '#a295cb',
      600: '#5c5270',
      700: '#4a4259',
      800: '#2b2636',
      900: '#131019',
    },
    background: {
      default: '#f0ecfa', // --color-paper
      paper: '#f0ecfa',
    },
    text: {
      primary: '#131019',
      secondary: '#5c5270',
      disabled: '#a295cb',
    },
    divider: '#cec5e1', // --color-rule
    error: { main: '#be2323' },
    success: { main: '#21763c' },
    warning: { main: '#b25e09' },
    info: { main: '#6b2ae3' },
  },
  typography: {
    fontFamily: fontBody,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 500,
    h1: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-display)',
      lineHeight: 1,
      letterSpacing: 'var(--tracking-display)',
      textTransform: 'lowercase',
      overflowWrap: 'break-word',
      minWidth: 0,
    },
    h2: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-section)',
      lineHeight: 1.05,
      letterSpacing: 'var(--tracking-display)',
      textTransform: 'lowercase',
      overflowWrap: 'break-word',
      minWidth: 0,
    },
    h3: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-title)',
      lineHeight: 1.2,
      letterSpacing: 'var(--tracking-display)',
      overflowWrap: 'break-word',
      minWidth: 0,
    },
    h4: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-xl)',
      lineHeight: 1.2,
      letterSpacing: 'var(--tracking-display)',
    },
    h5: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-lg)',
      lineHeight: 1.3,
    },
    h6: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-md)',
      lineHeight: 1.3,
    },
    subtitle1: { fontWeight: 400, fontSize: 'var(--text-lead)', lineHeight: 1.45 },
    subtitle2: { fontWeight: 500, fontSize: 'var(--text-sm)' },
    body1: { fontWeight: 400, fontSize: 'var(--text-md)', lineHeight: 1.55 },
    body2: { fontWeight: 400, fontSize: 'var(--text-sm)', lineHeight: 1.5 },
    button: {
      fontFamily: fontDisplay,
      fontWeight: 500,
      fontSize: 'var(--text-md)',
      textTransform: 'lowercase',
    },
    caption: { fontSize: 'var(--text-sm)', color: '#5c5270' },
    overline: { fontSize: 'var(--text-sm)', letterSpacing: 0, textTransform: 'none' },
  },
  shape: {
    borderRadius: 16,
  },
  shadows: [
    'none',
    ...Array(7).fill('none'),
    ...Array(17).fill('0 1px 2px rgba(19, 16, 25, 0.08), 0 4px 16px rgba(19, 16, 25, 0.06)'),
  ] as any,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: '#f0ecfa' },
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'default' },
      styleOverrides: {
        root: {
          backgroundColor: '#f0ecfa',
          color: '#131019',
          borderBottom: '1px solid #cec5e1',
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          textTransform: 'lowercase',
          borderRadius: 999,
          fontFamily: fontDisplay,
          fontWeight: 500,
          minHeight: 44,
          paddingLeft: 20,
          paddingRight: 20,
          transition:
            'background-color 120ms cubic-bezier(0.16, 1, 0.3, 1), color 120ms cubic-bezier(0.16, 1, 0.3, 1), border-color 120ms cubic-bezier(0.16, 1, 0.3, 1)',
        },
        containedPrimary: {
          backgroundColor: '#6b2ae3',
          color: '#f6f4fb',
          '&:hover': { backgroundColor: '#571dbc' },
        },
        outlined: {
          border: '1.5px solid #131019',
          color: '#131019',
          '&:hover': { border: '1.5px solid #6b2ae3', backgroundColor: '#6b2ae3', color: '#f6f4fb' },
        },
        text: {
          '&:hover': { backgroundColor: '#6b2ae3', color: '#f6f4fb' },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          '&:hover': { backgroundColor: '#6b2ae3', color: '#f6f4fb' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: '#e7e1f6',
          backgroundImage: 'none',
          borderRadius: 16,
          boxShadow: 'none',
          border: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
        rounded: { borderRadius: 16 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontFamily: fontDisplay,
          fontWeight: 500,
          textTransform: 'lowercase',
        },
        clickable: { minHeight: 44 },
        outlined: { border: '1.5px solid #a295cb', backgroundColor: 'transparent' },
        filled: { backgroundColor: '#ded6ef' },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          backgroundColor: '#e7e1f6',
          '& .MuiOutlinedInput-notchedOutline': {
            borderWidth: '1.5px',
            borderColor: '#5c5270',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#131019' },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#131019',
            borderWidth: '1.5px',
          },
          '&:has(> .MuiInputBase-input) .MuiOutlinedInput-notchedOutline': { border: 'none' },
          '&:has(> .MuiInputBase-input) .MuiInputBase-input': {
            border: '1.5px solid #5c5270',
            borderRadius: 999,
          },
          '&:has(> .MuiInputBase-input):hover .MuiInputBase-input': { borderColor: '#131019' },
          '&:has(> .MuiInputBase-input).Mui-focused .MuiInputBase-input': { borderColor: '#131019' },
        },
        multiline: {
          borderRadius: 16,
          '& .MuiInputBase-input': { borderRadius: '16px !important' },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { textTransform: 'lowercase', fontFamily: fontDisplay, fontWeight: 500 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          backgroundColor: '#f0ecfa',
          border: '1px solid #cec5e1',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#f0ecfa',
          borderRight: '1px solid #cec5e1',
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          border: '1px solid #cec5e1',
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: 'inherit',
          textUnderlineOffset: '0.16em',
          '&:hover': { color: '#6b2ae3' },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: '#cec5e1' },
      },
    },
    MuiStepLabel: {
      styleOverrides: {
        label: { fontFamily: fontDisplay, fontWeight: 500, textTransform: 'lowercase' },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
  },
});

export default theme;
