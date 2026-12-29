import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2457a6' },
    secondary: { main: '#57748f' },
    background: { default: '#f5f7fa', paper: '#ffffff' },
  },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: '2rem', fontWeight: 650, lineHeight: 1.25 },
    h2: { fontSize: '1.5rem', fontWeight: 650, lineHeight: 1.3 },
    body1: { fontSize: '0.9375rem' },
    body2: { fontSize: '0.8125rem' },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiTableCell: {
      styleOverrides: {
        root: { paddingTop: 8, paddingBottom: 8 },
        head: { fontWeight: 650 },
      },
    },
  },
})
