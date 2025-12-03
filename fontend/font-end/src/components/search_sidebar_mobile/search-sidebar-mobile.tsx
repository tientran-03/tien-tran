import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export const SearchSideBar: React.FC<{ onClose?: () => void }> = ({
  onClose,
}) => {
  const [query, setQuery] = useState("");

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        bgcolor: "background.paper",
        boxShadow: 3,
        p: 3,
        display: "grid",
        gridTemplateRows: "auto auto 1fr auto",
        zIndex: 1300,
        animation: "fadeInDown 0.3s ease",
        overflowY: "auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
          mb: 3,
        }}
      >
        <TextField
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Bạn muốn tìm gì hôm nay?"
          variant="outlined"
          size="small"
          fullWidth
          InputProps={{
            startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
          }}
        />
        <Button variant="outlined" onClick={onClose}>
          Đóng
        </Button>
      </Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          Tìm kiếm phổ biến
        </Typography>
        <Stack spacing={1}>
          {[
            "Săn coupon 10k",
            "Xu hướng màu sắc hè 2025",
            "Streetstyle",
            "Giày túi công sở",
          ].map((item) => (
            <Typography
              key={item}
              variant="body2"
              sx={{ cursor: "pointer", color: "primary.main" }}
            >
              {item}
            </Typography>
          ))}
        </Stack>
        <Divider sx={{ mt: 2, borderColor: "primary.main" }} />
      </Box>

      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          Xu hướng nổi bật
        </Typography>
        <Box
          component="img"
          src="https://www.cotstyle.com/cdn/shop/articles/Fashion_Styles_Ultimate_Guide.png?v=1712915461"
          alt="Xu hướng nổi bật"
          sx={{ width: 144, height: 144, objectFit: "cover", borderRadius: 1 }}
        />
      </Box>
    </Box>
  );
};
