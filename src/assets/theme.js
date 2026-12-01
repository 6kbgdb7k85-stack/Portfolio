import { createTheme } from "@mui/material";

const themeOptions = {
  palette: {
    mode: "light",
    primary: {
      main: "#000000",
    },
    secondary: {
      main: '#5c6bc0',
    },
    background: {
      default: "#9e9e9e",
      paper: "#AEB4B9",
    },
  },
};

export const theme = createTheme(themeOptions);
