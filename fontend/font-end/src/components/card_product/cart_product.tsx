import React from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Rating,
} from "@mui/material";
import { Link } from "react-router-dom";

interface ProductProp {
  productId: number;
  price: number;
  stockQuantity: number;
  description: string;
  productName: string;
  weight: number;
  brand: string;
  category: string;
  imageUrls: string[];
  rating?: number;
  engine?: string;
  horsepower?: string;
}

export const CardProduct: React.FC<{ product: ProductProp }> = ({ product }) => {
  return (
    <Card
      sx={{
        position: "relative",
        width: "100%",
        cursor: "pointer",
        borderRadius: 2,
        bgcolor: "#111827",
        color: "white",
        boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 6px 16px rgba(239,68,68,0.5)",
        },
        "&:hover .quick-view": { opacity: 1 },
      }}
    >
      <Box sx={{ position: "relative", overflow: "hidden" }}>
        <CardMedia
          component="img"
          image={product.imageUrls?.[0] || "/placeholder.png"}
          alt={product.productName}
          sx={{
            width: "100%",
            height: { xs: 160, sm: 200, md: 220 }, 
            objectFit: "cover",
            transition: "transform 0.4s ease",
            "&:hover": { transform: "scale(1.05)" },
          }}
        />

        <Box
          className="quick-view"
          sx={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 45,
            bgcolor: "rgba(0,0,0,0.7)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: 0,
            transition: "opacity 0.3s",
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          <Link
            to={`/product/${product.productId}`}
            style={{ color: "white", textDecoration: "none" }}
          >
            XEM CHI TIẾT
          </Link>
        </Box>
      </Box>
      <CardContent sx={{ pt: 2, pb: 2 }}>
        <Typography
          variant="body1"
          fontWeight={700}
          noWrap
          sx={{
            color: "white",
            textTransform: "uppercase",
            fontSize: { xs: "0.9rem", sm: "1rem" },
          }}
        >
          {product.productName}
        </Typography>
        <Rating
          name="read-only"
          value={product.rating ?? 4.5}
          precision={0.5}
          readOnly
          sx={{ fontSize: { xs: "1rem", sm: "1.2rem" }, color: "#facc15", mt: 0.5 }}
        />
        <Typography
          variant="body2"
          sx={{ mt: 0.5, color: "#9ca3af" }}
          noWrap
        >
          {product.brand}
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Typography
            variant="caption"
            sx={{ display: "block", color: "#d1d5db" }}
            noWrap
          >
            Động cơ: {product.engine ?? "N/A"}
          </Typography>
          <Typography
            variant="caption"
            sx={{ display: "block", color: "#d1d5db" }}
            noWrap
          >
            Công suất: {product.horsepower ?? "N/A"}
          </Typography>
          <Typography
            variant="caption"
            sx={{ display: "block", color: "#d1d5db" }}
            noWrap
          >
            Trọng lượng: {product.weight} Kg
          </Typography>
        </Box>
        <Typography
          variant="h6"
          fontWeight={800}
          sx={{ mt: 1, color: "#ef4444", fontSize: { xs: "1rem", sm: "1.1rem" } }}
        >
          {product.price.toLocaleString("vi-VN")} đ
        </Typography>
      </CardContent>
    </Card>
  );
};
