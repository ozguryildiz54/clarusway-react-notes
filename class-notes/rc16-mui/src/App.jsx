import "./App.css";
import MuiTypography from "./components/MuiTypography";
import MuiFormElements from "./components/MuiFormElements";
import MuiAppBar from "./components/MuiAppBar";
import BasicGrid from "./components/MuiGrid";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette:{
    primary:{
      main:'#a12345',
    },
    secondary:{
      main:"#154360"
    }
  },
  typography:{
    fontFamily:"'Lato', sans-serif"
  },
  components:{
    MuiButton:{
      styleOverrides:{
        root:{
          fontWeight:"bolder",
          border:"3px solid red"
        }
      }
    }
  }
});

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <MuiAppBar />
        <MuiTypography/>
  <MuiFormElements/>
        <BasicGrid />
      </ThemeProvider>
    </>
  );
}

export default App;
