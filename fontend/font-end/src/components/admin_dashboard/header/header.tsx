
import React, { useState, useEffect } from "react";
import {
  IconButton,
  Box,
  InputBase,
  Badge,
  Paper,
  Tooltip,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Notifications as NotificationsIcon,
  AccountCircle,
  Settings,
  Brightness4,
  Brightness7,
} from "@mui/icons-material";

interface HeaderProps {
  isDark: boolean;
  setIsDark: (value: boolean) => void;
  toggleSidebar: () => void;
}

export const HeaderAdmin: React.FC<HeaderProps> = ({ isDark, setIsDark, toggleSidebar }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const iconStyle = { color: "#888" };

  return (
    <Paper
      elevation={scrolled ? 3 : 0}
      sx={{
        position: "sticky",
        top: 20,
        zIndex: 1100,
        borderRadius: 2,
        px: 3,
        py: 2,
        margin: 2,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        bgcolor: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
        color: scrolled ? "black" : "white",
        transition: "0.3s",
      }}
    >
      <Box>
        <IconButton onClick={toggleSidebar} sx={iconStyle}><MenuIcon /></IconButton>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{
          display: "flex",
          alignItems: "center",
          border: "1px solid",
          borderColor: "#888",
          borderRadius: 2,
          px: 2,
          py: 0.5,
          color: "#888",
          "& input::placeholder": { color: "rgba(136,136,136,0.7)" },
        }}>
          <InputBase placeholder="Search here" sx={{ color: "inherit" }} />
        </Box>

        <Tooltip title="Toggle Light/Dark Mode">
          <IconButton onClick={() => setIsDark(!isDark)} sx={iconStyle}>
            {isDark ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Tooltip>

        <IconButton sx={iconStyle}><AccountCircle /></IconButton>
        <IconButton sx={iconStyle}><Settings /></IconButton>
        <IconButton sx={iconStyle}>
          <Badge badgeContent={9} color="error"><NotificationsIcon /></Badge>
        </IconButton>
      </Box>
    </Paper>
  );
};
