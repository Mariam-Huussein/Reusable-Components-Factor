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
