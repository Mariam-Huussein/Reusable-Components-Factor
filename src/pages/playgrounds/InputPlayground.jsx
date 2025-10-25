import { useState } from "react";
import {
  Grid,
  Box,
  Typography,
  FormControlLabel,
  Switch,
  TextField,
  Paper,
} from "@mui/material";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import CustomInput from "../../components/CustomInput";

export default function InputPlayground() {
  const [label, setLabel] = useState("Username");
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [helperText, setHelperText] = useState("");
  const [disabled, setDisabled] = useState(false);
  const [required, setRequired] = useState(false);

  const codeString = `
  import { TextField } from "@mui/material";
  export default function CustomInput({
    label = "Enter text",
    type = "text",
    error = false,
    success = false,
    disabled = false,
    required = false,
    helperText = "",
    value,
    onChange,
  }) {
    return (
      <TextField
        label={label}
        type={type}
        value={value}
        onChange={onChange}
        error={error}
        required={required}
        disabled={disabled}
        helperText={error ? "Error: Invalid input" : helperText}
        fullWidth
        sx={{
          "& .MuiInputBase-root": {
            borderColor: success ? "green" : undefined,
          },
        }}
      />
    );
  }`;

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
          Input Playground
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
              <CustomInput
                label={label}
                type={"text"}
                error={error}
                success={success}
                disabled={disabled}
                required={required}
                helperText={helperText}
                value={value}
                onChange={onchange}
              />
            </Box>
          </Grid>

          {/* Right Side: Controls */}
          <Grid item xs={12} md={6}>
            <Box display="flex" flexDirection="column" gap={2}>
              <TextField
                label="Label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                fullWidth
              />
              <TextField
                label="Helper Text"
                value={helperText}
                onChange={(e) => setHelperText(e.target.value)}
                fullWidth
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={error}
                    onChange={(e) => setError(e.target.checked)}
                  />
                }
                label="Error"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={disabled}
                    onChange={(e) => setDisabled(e.target.checked)}
                  />
                }
                label="Disabled"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={required}
                    onChange={(e) => setRequired(e.target.checked)}
                  />
                }
                label="Required"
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
