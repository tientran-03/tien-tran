import React from "react";
import CheckIcon from "@mui/icons-material/Check";
import {
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
} from "@mui/material";

interface SortProductProps {
  selected?: string;
  onSelect?: (value: string) => void;
}

const options = [
  { label: "Mặc định", value: "default" },
  { label: "Bán chạy nhất", value: "best_selling" },
  { label: "Giá tăng dần", value: "price_asc" },
  { label: "Giá giảm dần", value: "price_desc" },
];

export const SortProduct: React.FC<SortProductProps> = ({
  selected = "default",
  onSelect,
}) => {
  return (
    <Paper
      elevation={3}
      sx={{
        width: 430,
        mt: 1,
        position: "absolute",
        right: 20,
        zIndex: 50,
        animation: "fadeInDown 0.3s",
      }}
    >
      <List>
        {options.map(({ label, value }) => (
          <ListItem key={value} disablePadding>
            <ListItemButton
              selected={selected === value}
              onClick={() => onSelect && onSelect(value)}
              sx={{
                "&.Mui-selected": {
                  bgcolor: "grey.100",
                  "& .MuiListItemIcon-root": { color: "primary.main" },
                },
              }}
            >
              <ListItemText primary={label} />
              {selected === value && (
                <ListItemIcon>
                  <CheckIcon fontSize="small" />
                </ListItemIcon>
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};
