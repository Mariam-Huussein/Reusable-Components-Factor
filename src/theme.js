import { createTheme } from "@mui/material/styles";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#6a1b9a" },
    secondary: { main: "#ff7043" },
    background: { default: "#f9f9f9", paper: "#fff" },
    text: { primary: "#212121", secondary: "#757575" },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "'Poppins', sans-serif" },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#ba68c8" },
    secondary: { main: "#ff8a65" },
    background: { default: "#121212", paper: "#1e1e1e" },
    text: { primary: "#f5f5f5", secondary: "#bdbdbd" },
  },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "'Poppins', sans-serif" },
});
