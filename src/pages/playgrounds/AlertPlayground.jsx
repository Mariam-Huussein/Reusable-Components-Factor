import { useState } from "react";
import {
  Grid,
  Box,
  Typography,
  Paper,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from "@mui/material";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { CustomAlert } from "../../components/CustomAlert";

export default function AlertPlayground() {
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState("success");
  const [message, setMessage] = useState("Action completed successfully!");

  const codeString = `
  import { Alert, Snackbar } from "@mui/material";
  
  export default function CustomAlert({
    open,
    onClose,
    severity = "success",
    message = "Action completed successfully!",
  }) {
    return (
      <Snackbar open={open} autoHideDuration={3000} onClose={onClose}>
        <Alert onClose={onClose} severity={severity} variant="filled" sx={{ width: "100%" }}>
          {message}
        </Alert>
      </Snackbar>
    );
  }
  
  `;

  const handleClose = () => setOpen(false);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "background.default",
        p: 4,
      }}
    >
      <Paper sx={{ p: 4, maxWidth: 1000, width: "100%", borderRadius: 3 }}>
        <Typography variant="h5" mb={3} fontWeight="bold" textAlign="center">
          Alert Playground
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Button variant="contained" onClick={() => setOpen(true)}>
              Show Alert
            </Button>
            <CustomAlert
              open={open}
              onClose={handleClose}
              severity={severity}
              message={message}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Box display="flex" flexDirection="column" gap={2}>
              <FormControl fullWidth>
                <InputLabel>Severity</InputLabel>
                <Select
                  value={severity}
                  label="Severity"
                  onChange={(e) => setSeverity(e.target.value)}
                >
                  <MenuItem value="success">Success</MenuItem>
                  <MenuItem value="error">Error</MenuItem>
                  <MenuItem value="warning">Warning</MenuItem>
                  <MenuItem value="info">Info</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </Box>
          </Grid>
        </Grid>

        <Box mt={4}>
          <Typography variant="subtitle1" fontWeight="bold" mb={1}>
            Code Example
          </Typography>
          <SyntaxHighlighter language="jsx" style={oneDark}>
            {codeString}
          </SyntaxHighlighter>
        </Box>
      </Paper>
    </Box>
  );
}
