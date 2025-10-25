// ButtonPlayground.jsx
import { useState } from "react";
import {
  Grid,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Paper,
} from "@mui/material";
import { Save, Delete, Send } from "@mui/icons-material";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import CustomButton from "../../components/CustomButton";

export default function ButtonPlayground() {
  const [variant, setVariant] = useState("contained");
  const [color, setColor] = useState("primary");
  const [size, setSize] = useState("medium");
  const [text, setText] = useState("Click Me");
  const [icon, setIcon] = useState("");

  const icons = {
    Save: <Save />,
    Delete: <Delete />,
    Send: <Send />,
  };

  const selectedIcon = icons[icon] || null;

  const codeString = `
  import { Button } from "@mui/material";
    import { Save, Delete, Send } from "@mui/icons-material";

    const icons = { Save: <Save />, Delete: <Delete />, Send: <Send /> };

    export default function CustomButton({
      variant = "contained",
      color = "primary",
      size = "medium",
      icon = "",
      children = "Click Me",
      ...props
    }) {
      const startIcon = icon ? icons[icon] : null;
      return (
        <Button
          variant={variant}
          color={color}
          size={size}
          startIcon={startIcon}
          {...props}
        >
          {children}
        </Button>
      );
  }
  `;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default",
        p: 4,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: "100%",
          maxWidth: 1000,
          p: 4,
          borderRadius: 3,
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="h5" mb={3} fontWeight="bold" textAlign="center">
          Button Playground
        </Typography>

        <Grid container spacing={4} alignItems="center" justifyContent="center">
          {/* Left Side: Preview */}
          <Grid item xs={12} md={6}>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height={150}
            >
              <CustomButton
                variant={variant}
                color={color}
                size={size}
                startIcon={selectedIcon}
              >
                {text}
              </CustomButton>
            </Box>
          </Grid>

          {/* Right Side: Controls */}
          <Grid item xs={12} md={6}>
            <Box display="flex" flexDirection="column" gap={2}>
              <FormControl fullWidth>
                <InputLabel>Variant</InputLabel>
                <Select
                  value={variant}
                  label="Variant"
                  onChange={(e) => setVariant(e.target.value)}
                >
                  <MenuItem value="contained">Contained</MenuItem>
                  <MenuItem value="outlined">Outlined</MenuItem>
                  <MenuItem value="text">Text</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Color</InputLabel>
                <Select
                  value={color}
                  label="Color"
                  onChange={(e) => setColor(e.target.value)}
                >
                  <MenuItem value="primary">Primary</MenuItem>
                  <MenuItem value="secondary">Secondary</MenuItem>
                  <MenuItem value="success">Success</MenuItem>
                  <MenuItem value="error">Error</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="info">Info</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Size</InputLabel>
                <Select
                  value={size}
                  label="Size"
                  onChange={(e) => setSize(e.target.value)}
                >
                  <MenuItem value="small">Small</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="large">Large</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Icon</InputLabel>
                <Select
                  value={icon}
                  label="Icon"
                  onChange={(e) => setIcon(e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  <MenuItem value="Save">Save</MenuItem>
                  <MenuItem value="Delete">Delete</MenuItem>
                  <MenuItem value="Send">Send</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="Button Text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                fullWidth
              />
            </Box>
          </Grid>
        </Grid>

        {/* Code Block */}
        <Box mt={4}>
          <Typography variant="subtitle1" fontWeight="bold" mb={1}>
            Code Example
          </Typography>
          <SyntaxHighlighter
            language="jsx"
            style={oneDark}
            customStyle={{ borderRadius: "10px", fontSize: "0.9rem" }}
          >
            {codeString}
          </SyntaxHighlighter>
        </Box>
      </Paper>
    </Box>
  );
}
