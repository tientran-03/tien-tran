import React, { useState } from "react";
import Drawer from "@mui/material/Drawer";
import { Collapse, IconButton, Checkbox } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { useFilterStore } from "../../store/store";

export const SidebarFilter: React.FC = () => {
  const closeSidebar = useFilterStore((state) => state.closeSidebar);
  const isSidebarOpen = useFilterStore((state) => state.isSidebarOpen);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    brand: true,
    model: false,
    year: false,
    capacity: false,
    fuel: false,
    color: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <Drawer
      anchor="left"
      open={isSidebarOpen}
      onClose={closeSidebar}
      slotProps={{
        paper: {
          sx: {
            width: 360,
            p: 3,
            bgcolor: "#f9f9f9",
            borderRight: "1px solid #e5e5e5",
          },
        },
      }}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center mb-4 border-b pb-3">
          <IconButton onClick={closeSidebar}>
            <ArrowBackIcon />
          </IconButton>
          <div className="flex-grow text-center font-bold text-xl text-gray-700">
            Bộ lọc xe nâng
          </div>
        </div>

        <div className="flex-1 overflow-auto space-y-6">
          <div>
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 border-b pb-2"
              onClick={() => toggleSection("brand")}
            >
              <span>Hãng xe nâng</span>
              <ArrowDropDownIcon
                sx={{
                  transform: openSections.brand ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              />
            </div>
            <Collapse in={openSections.brand} timeout="auto" unmountOnExit>
              <div className="mt-3 space-y-3">
                {["Toyota", "Komatsu", "Mitsubishi", "Hyster", "TCM"].map(
                  (brand) => (
                    <label key={brand} className="flex items-center space-x-2 text-gray-700">
                      <Checkbox size="small" />
                      <span>{brand}</span>
                    </label>
                  )
                )}
              </div>
            </Collapse>
          </div>
          <div>
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 border-b pb-2"
              onClick={() => toggleSection("model")}
            >
              <span>Dòng xe nâng</span>
              <ArrowDropDownIcon
                sx={{
                  transform: openSections.model ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              />
            </div>
            <Collapse in={openSections.model} timeout="auto" unmountOnExit>
              <div className="mt-3 space-y-3">
                {["Xe nâng điện", "Xe nâng dầu", "Xe nâng tay", "Xe nâng reach truck"].map(
                  (model) => (
                    <label key={model} className="flex items-center space-x-2 text-gray-700">
                      <Checkbox size="small" />
                      <span>{model}</span>
                    </label>
                  )
                )}
              </div>
            </Collapse>
          </div>
          <div>
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 border-b pb-2"
              onClick={() => toggleSection("year")}
            >
              <span>Năm sản xuất</span>
              <ArrowDropDownIcon
                sx={{
                  transform: openSections.year ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              />
            </div>
            <Collapse in={openSections.year} timeout="auto" unmountOnExit>
              <div className="mt-3 space-y-3">
                {["2023 - 2024", "2020 - 2022", "Trước 2020"].map((year) => (
                  <label key={year} className="flex items-center space-x-2 text-gray-700">
                    <Checkbox size="small" />
                    <span>{year}</span>
                  </label>
                ))}
              </div>
            </Collapse>
          </div>
          <div>
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 border-b pb-2"
              onClick={() => toggleSection("capacity")}
            >
              <span>Tải trọng nâng</span>
              <ArrowDropDownIcon
                sx={{
                  transform: openSections.capacity ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              />
            </div>
            <Collapse in={openSections.capacity} timeout="auto" unmountOnExit>
              <div className="mt-3 space-y-3">
                {["Dưới 1 tấn", "1 - 3 tấn", "3 - 5 tấn", "Trên 5 tấn"].map((cap) => (
                  <label key={cap} className="flex items-center space-x-2 text-gray-700">
                    <Checkbox size="small" />
                    <span>{cap}</span>
                  </label>
                ))}
              </div>
            </Collapse>
          </div>
          <div>
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 border-b pb-2"
              onClick={() => toggleSection("fuel")}
            >
              <span>Loại nhiên liệu</span>
              <ArrowDropDownIcon
                sx={{
                  transform: openSections.fuel ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              />
            </div>
            <Collapse in={openSections.fuel} timeout="auto" unmountOnExit>
              <div className="mt-3 space-y-3">
                {["Điện", "Dầu Diesel", "Gas"].map((fuel) => (
                  <label key={fuel} className="flex items-center space-x-2 text-gray-700">
                    <Checkbox size="small" />
                    <span>{fuel}</span>
                  </label>
                ))}
              </div>
            </Collapse>
          </div>
          <div>
            <div
              className="flex justify-between items-center cursor-pointer font-semibold text-gray-800 border-b pb-2"
              onClick={() => toggleSection("color")}
            >
              <span>Màu sắc</span>
              <ArrowDropDownIcon
                sx={{
                  transform: openSections.color ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s",
                }}
              />
            </div>
            <Collapse in={openSections.color} timeout="auto" unmountOnExit>
              <div className="mt-3 space-y-3">
                {["Đỏ", "Vàng", "Cam", "Xanh", "Đen"].map((color) => (
                  <label key={color} className="flex items-center space-x-2 text-gray-700">
                    <Checkbox size="small" />
                    <span>{color}</span>
                  </label>
                ))}
              </div>
            </Collapse>
          </div>
        </div>
        <div className="mt-auto space-y-3">
          <div className="p-3 rounded-full bg-blue-600 text-white text-center font-semibold cursor-pointer hover:bg-blue-700">
            Hoàn tất
          </div>
          <div className="p-3 rounded-full bg-gray-200 text-red-600 text-center font-semibold cursor-pointer hover:bg-gray-300">
            Xoá bộ lọc
          </div>
        </div>
      </div>
    </Drawer>
  );
};
