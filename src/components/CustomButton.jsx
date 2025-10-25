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
