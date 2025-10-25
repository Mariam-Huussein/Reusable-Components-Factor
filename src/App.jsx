import { useState } from "react";
import {
  ThemeProvider,
  CssBaseline,
  Button,
} from "@mui/material";
import { lightTheme, darkTheme } from "./theme";
import PlaygroundDashboard from "./pages/PlaygroundDashboard";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <CssBaseline />
      <div style={{ padding: "1.5rem" }}>
        <Button
          variant="contained"
          color="secondary"
          onClick={toggleTheme}
          sx={{ mb: 3 }}
        >
          Toggle {isDark ? "Light" : "Dark"} Mode
        </Button>
        <PlaygroundDashboard/>
      </div>
    </ThemeProvider>
  );
}
