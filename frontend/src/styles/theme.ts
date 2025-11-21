import { createTheme } from '@mui/material/styles';

// A custom dark theme for our space strategy game
const theme = createTheme({
  palette: {
    mode: 'dark', // Enable dark mode
    primary: {
      main: '#00bcd4', // Cyan for primary actions
    },
    secondary: {
      main: '#ff9800', // Orange for secondary actions
    },
    background: {
      default: '#121212', // Very dark background
      paper: '#1e1e1e', // Slightly lighter for paper-like elements
    },
    text: {
      primary: '#e0e0e0', // Light gray text
      secondary: '#a0a0a0', // Muted text
    },
  },
  typography: {
    fontFamily: [
      'Roboto', // Default font
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      // Add a custom sci-fi font here if available
    ].join(','),
    h5: {
      color: '#00bcd4', // Make headers stand out
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8, // Slightly rounded buttons
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8, // Rounded text fields
          },
        },
      },
    },
  },
});

export default theme;
