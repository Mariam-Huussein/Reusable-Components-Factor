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
}
