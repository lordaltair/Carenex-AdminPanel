import 'assets/roboto/style.css'
import { createTheme } from '@material-ui/core/styles'

const theme = createTheme({
  direction: 'ltr',
  typography: {
    fontFamily: 'Roboto',
    fontSize: 12,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,
  },
  palette: {
    primary: {
      main: '#175781',
      contrastText: '#fff',
    },
    secondary: {
      main: '#D4A017',
      contrastText: '#fff',
    },
  },
})

export default theme
