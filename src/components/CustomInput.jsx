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
}
