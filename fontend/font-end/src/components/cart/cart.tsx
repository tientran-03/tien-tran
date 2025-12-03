import React, { useState } from "react";
import {
  Paper,
  Typography,
  IconButton,
  Button,
  Divider,
  Box,
} from "@mui/material";
import { Delete, Add, Remove } from "@mui/icons-material";
import { styled } from "@mui/material/styles";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
  specs: { key: string; value: string }[];
}

const StyledPaper = styled(Paper)(({ theme }) => ({
  maxWidth: 1000,
  margin: "auto",
  padding: theme.spacing(3),
  borderRadius: Number(theme.shape.borderRadius) * 2,
  backdropFilter: "blur(10px)",
  background: "linear-gradient(145deg, #ffffff, #f5f5f5)",
  boxShadow: "0 12px 48px rgba(0,0,0,0.15)",
  border: "1px solid rgba(0,0,0,0.05)",
}));

const CartItemContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  marginBottom: theme.spacing(3),
  padding: theme.spacing(2),
  background: "#fafafa",
  borderRadius: theme.shape.borderRadius,
  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "#f0f0f0",
    boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#000000",
  color: "#ffffff",
  fontWeight: "bold",
  "&:hover": {
    backgroundColor: "#222222",
  },
  borderRadius: theme.shape.borderRadius,
}));

const QuantityButton = styled(Button)(({ theme }) => ({
  minWidth: 36,
  height: 36,
  color: "#00b8d4",
  borderColor: "#00b8d4",
  "&:hover": {
    backgroundColor: "rgba(0, 184, 212, 0.1)",
    borderColor: "#00b8d4",
  },
}));

export const Cart: React.FC = () => {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: 1,
      name: "Lamborghini Aventador",
      price: 1200000000,
      quantity: 1,
      image:
        "https://bacnam.vn/wp-content/uploads/2024/03/phu-tung-o-to-27.png",
      specs: [
        { key: "Công suất", value: "769 HP" },
        { key: "Vận tốc tối đa", value: "350 km/h" },
        { key: "0-100 km/h", value: "2.9s" },
      ],
    },
    {
      id: 2,
      name: "Lamborghini Huracan",
      price: 900000000,
      quantity: 2,
      image:
        "https://media.vov.vn/sites/default/files/styles/large/public/2023-07/z4500176061644_8dd6ee4c917cd893d7ae135dc8a51368.jpg",
      specs: [
        { key: "Công suất", value: "610 HP" },
        { key: "Vận tốc tối đa", value: "325 km/h" },
        { key: "0-100 km/h", value: "3.2s" },
      ],
    },
  ]);

  const handleDelete = (id: number) =>
    setItems(items.filter((item) => item.id !== id));
  const handleQuantityChange = (id: number, delta: number) =>
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <StyledPaper elevation={3}>
      <Typography
        variant="h5"
        sx={{
          color: "#111111",
          fontWeight: "bold",
          mb: 3,
          textAlign: "center",
          textShadow: "0 0 4px rgba(0,0,0,0.2)",
        }}
      >
        Giỏ Hàng
      </Typography>

      {items.map((item) => (
        <CartItemContainer key={item.id}>
          <img
            src={item.image}
            alt={item.name}
            style={{
              width: 100,
              height: 100,
              borderRadius: 12,
              objectFit: "cover",
              border: "1px solid rgba(0,0,0,0.05)",
            }}
          />
          <Box sx={{ flex: 1, ml: 2 }}>
            <Typography
              sx={{ color: "#333", fontWeight: "bold", fontSize: 16 }}
            >
              {item.name}
            </Typography>
            <Typography sx={{ color: "#555", mb: 1 }}>
              {item.price.toLocaleString()} VND
            </Typography>

            <Box sx={{ mb: 1 }}>
              {item.specs.map((spec) => (
                <Typography
                  key={spec.key}
                  sx={{ color: "#666", fontSize: 12, lineHeight: 1.4 }}
                >
                  {spec.key}: {spec.value}
                </Typography>
              ))}
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <QuantityButton
                variant="outlined"
                size="small"
                onClick={() => handleQuantityChange(item.id, -1)}
              >
                <Remove fontSize="small" />
              </QuantityButton>
              <Typography
                sx={{ color: "#333", width: 40, textAlign: "center" }}
              >
                {item.quantity}
              </Typography>
              <QuantityButton
                variant="outlined"
                size="small"
                onClick={() => handleQuantityChange(item.id, 1)}
              >
                <Add fontSize="small" />
              </QuantityButton>
            </Box>
          </Box>
          <IconButton
            onClick={() => handleDelete(item.id)}
            sx={{ color: "red" }}
          >
            <Delete />
          </IconButton>
        </CartItemContainer>
      ))}

      <Divider sx={{ borderColor: "rgba(0,0,0,0.08)", my: 3 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography sx={{ color: "#333", fontWeight: "bold" }}>
          Tổng cộng:
        </Typography>
        <Typography sx={{ color: "#00b8d4", fontWeight: "bold" }}>
          {total.toLocaleString()} VND
        </Typography>
      </Box>
    </StyledPaper>
  );
};
