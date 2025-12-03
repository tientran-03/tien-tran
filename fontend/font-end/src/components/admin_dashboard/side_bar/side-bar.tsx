import React, { useState } from "react";
import {
  Drawer,
  Avatar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Divider,
} from "@mui/material";
import {
  Dashboard,
  Image,
  Apps,
  ShoppingCart,
  Lock,
  ExpandLess,
  ExpandMore,
  Settings,
  Logout,
  Person,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

type SectionKey =
  | "dashboard"
  | "pages"
  | "apps"
  | "ecommerce"
  | "auth"
  | "docs"
  | "userMenu";

interface SidebarProps {
  open: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ open }) => {
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>(
    {
      dashboard: false,
      pages: false,
      apps: false,
      ecommerce: false,
      auth: false,
      docs: false,
      userMenu: false,
    }
  );

  const handleToggle = (section: SectionKey) =>
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const handleSelect = (index: number) => setSelectedIndex(index);

  const menus = [
    {
      key: "dashboard",
      icon: <Dashboard />,
      label: "Thống kê",
      nested: [{ text: "Thống kê 1", to: "/admin" }],
    },
    {
      key: "pages",
      icon: <Image />,
      label: "Trang",
      nested: [{ text: "Hồ sơ cá nhân", to: "/admin/profile" }],
    },
    {
      key: "ecommerce",
      icon: <ShoppingCart />,
      label: "Sản phẩm",
      nested: [
        { text: "Thêm sản phẩm", to: "/admin/add-product" },
        { text: "Chỉnh sửa sản phẩm", to: "/admin/edit-product" },
        { text: "Xóa sản phẩm", to: "/admin/delete-product" },
      ],
    },
    { key: "auth", icon: <Lock />, label: "Xác thực", nested: [] },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? 280 : 80,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: open ? 280 : 80,
          margin: "20px",
          height: `calc(98vh - 20px)`,
          padding: "20px",
          borderRadius: "10px",
          backgroundColor: "rgb(30, 30, 47)",
          color: "rgb(245, 245, 245)",
          overflow: "auto",
          transition: "width 0.3s",
        },
      }}
    >
      <List>
        <ListItemButton onClick={() => handleToggle("userMenu")}>
          <ListItemIcon>
            <Avatar
              alt="Tien dep zai"
              src="https://randomuser.me/api/portraits/women/44.jpg"
              sx={{ width: 32, height: 32 }}
            />
          </ListItemIcon>
          {open && (
            <>
              <ListItemText
                primary="Tiến đẹp zai"
                primaryTypographyProps={{ fontWeight: 500 }}
              />
              {openSections.userMenu ? <ExpandLess /> : <ExpandMore />}
            </>
          )}
        </ListItemButton>
        <Collapse
          in={openSections.userMenu && open}
          timeout="auto"
          unmountOnExit
        >
          <List component="div" disablePadding>
            {[
              { text: "Hồ sơ của tôi", icon: <Person />, idx: 0 },
              { text: "Cài đặt", icon: <Settings />, idx: 1 },
              { text: "Đăng xuất", icon: <Logout />, idx: 2 },
            ].map(({ text, icon, idx }) => (
              <ListItemButton
                key={text}
                selected={selectedIndex === idx}
                onClick={() => handleSelect(idx)}
                sx={{
                  pl: 6,
                  borderRadius: 1,
                  mb: idx !== 2 ? 0.5 : 0,
                  "&.Mui-selected": {
                    backgroundColor: "#3f3f5b",
                    "& .MuiListItemIcon-root": { color: "#90caf9" },
                  },
                  "&:hover": { backgroundColor: "#35354a" },
                }}
              >
                <ListItemIcon sx={{ color: "#fff" }}>{icon}</ListItemIcon>
                {open && <ListItemText primary={text} />}
              </ListItemButton>
            ))}
          </List>
        </Collapse>
      </List>

      <Divider sx={{ borderColor: "#444", my: 2 }} />

      <List>
        {menus.map(({ key, icon, label, nested }) => (
          <React.Fragment key={key}>
            <ListItemButton onClick={() => handleToggle(key as SectionKey)}>
              <ListItemIcon sx={{ color: "#fff" }}>{icon}</ListItemIcon>
              {open && (
                <>
                  <ListItemText primary={label} />
                  {openSections[key as SectionKey] ? (
                    <ExpandLess />
                  ) : (
                    <ExpandMore />
                  )}
                </>
              )}
            </ListItemButton>
            <Collapse
              in={openSections[key as SectionKey] && open}
              timeout="auto"
              unmountOnExit
            >
              <List component="div" disablePadding>
                {nested.map(({ text, to }) => (
                  <ListItemButton
                    key={text}
                    component={Link}
                    to={to!}
                    sx={{
                      pl: 4,
                      borderRadius: 1,
                      "&:hover": { backgroundColor: "#35354a" },
                    }}
                  >
                    <ListItemText primary={text} />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          </React.Fragment>
        ))}
      </List>
    </Drawer>
  );
};
