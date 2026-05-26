import * as React from 'react'
import * as ReactDOM from 'react-dom/client'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import App from './App'

const theme = createTheme({
  palette: {
    primary: { main: '#475569' },
    secondary: { main: '#0d9488' },
  },
  typography: {
    fontFamily: '\'Inter\', sans-serif',
  },
})

ReactDOM.createRoot(document.querySelector('#root')!).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <App />
  </ThemeProvider>,
)