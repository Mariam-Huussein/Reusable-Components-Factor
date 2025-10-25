import React, { useState } from "react";
import {
  Button,
  Modal,
  Box,
  Typography,
  TextField,
  IconButton,
} from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import CustomModal from "../../components/CustomModal";

const ModalPlayground = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("Sample Modal Title");
  const [content, setContent] = useState("This is a sample modal content.");
  const [color, setColor] = useState("primary");

  const handleCopy = () => {
    navigator.clipboard.writeText(codeString);
  };

  const codeString = `
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

export default function CustomModal({ open, onClose, title, children }) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent dividers>{children}</DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
`;

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "3rem auto",
        textAlign: "center",
        padding: "2rem",
        background: "rgba(255,255,255,0.05)",
        borderRadius: 16,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Modal Playground
      </Typography>

      <Box
        display="flex"
        justifyContent="center"
        gap={2}
        flexWrap="wrap"
        mb={3}
      >
        <TextField
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          size="small"
        />
        <TextField
          label="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          size="small"
        />
        <TextField
          label="Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          size="small"
          helperText='Try "primary", "secondary", "success"...'
        />
      </Box>

      <Button
        variant="contained"
        color={color}
        onClick={() => setOpen(true)}
        sx={{ mb: 2 }}
      >
        Open Modal
      </Button>

      <CustomModal
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        children={content}
      />

      <Box mt={4} position="relative">
        <IconButton
          onClick={handleCopy}
          sx={{ position: "absolute", right: 10, top: 10, zIndex: 1 }}
        >
          <ContentCopyIcon fontSize="small" />
        </IconButton>
        <SyntaxHighlighter
          language="jsx"
          style={oneDark}
          customStyle={{
            borderRadius: 12,
            textAlign: "left",
            padding: "1rem",
            fontSize: "0.9rem",
          }}
        >
          {codeString}
        </SyntaxHighlighter>
      </Box>
    </div>
  );
};

export default ModalPlayground;
