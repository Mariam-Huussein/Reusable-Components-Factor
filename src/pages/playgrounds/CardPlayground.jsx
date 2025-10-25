import { useState } from "react";
import {
  Grid,
  Box,
  Typography,
  Paper,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import CustomCard from "../../components/CustomCard";

export default function CardPlayground() {
  const [layout, setLayout] = useState("column");
  const [title, setTitle] = useState("Luxury Spa Resort");
  const [description, setDescription] = useState(
    "Experience the finest relaxation and rejuvenation at our exclusive spa."
  );
  const [image, setImage] = useState("/image.png");

  const codeString = `
  import { Card, CardContent, CardMedia, Typography, Box } from "@mui/material";
  export default function CustomCard({
    layout = "column", // "column" | "row"
    image,
    title,
    description,
  }) {
    return (
      <Card
        sx={{
          display: "flex",
          flexDirection: layout,
          maxWidth: layout === "row" ? 600 : 345,
          borderRadius: 3,
          boxShadow: 4,
        }}
      >
        {image && (
          <CardMedia
            component="img"
            image={image}
            alt={title}
            sx={{
              width: layout === "row" ? 200 : "100%",
              height: layout === "row" ? "auto" : 200,
              objectFit: "cover",
            }}
          />
        )}
        <CardContent>
          <Typography variant="h6" fontWeight="bold">
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        </CardContent>
      </Card>
    );
  }`;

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
          Card Playground
        </Typography>

        <Grid container spacing={4} justifyContent={"center"}>
          <Grid item xs={12} md={6}>
            <CustomCard
              layout={layout}
              image={image}
              title={title}
              description={description}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Box display="flex" flexDirection="column" gap={2}>
              <FormControl fullWidth>
                <InputLabel>Layout</InputLabel>
                <Select
                  value={layout}
                  label="Layout"
                  onChange={(e) => setLayout(e.target.value)}
                >
                  <MenuItem value="column">Column</MenuItem>
                  <MenuItem value="row">Row</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <TextField
                label="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                multiline
                rows={3}
              />
              <TextField
                label="Image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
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
