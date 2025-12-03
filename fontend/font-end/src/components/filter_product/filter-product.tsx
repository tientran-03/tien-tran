import React, { useState, useRef, useEffect } from "react";
import SortIcon from "@mui/icons-material/Sort";
import GridViewIcon from "@mui/icons-material/GridView";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { useScreenType } from "../../hooks";
import { useColsToggle } from "../../hooks/ui/useColsToggle";
import { SortProduct } from "../sort_product";
import { Button } from "@mui/material";
import { SidebarFilter } from "../sidebar_filter";
import { useFilterStore } from "../../store/store";
import { AnimatePresence, motion } from "framer-motion";

export const FilterProduct: React.FC = () => {
  const screen = useScreenType();
  const { cols, setCols } = useColsToggle();
  const [sortProduct, setSortProduct] = useState(false);
  const { isSidebarOpen, openSidebar } = useFilterStore();

  const sortRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortProduct(false);
      }
    }
    if (sortProduct) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [sortProduct]);

  const filterButtonStyle = {
    borderRadius: "9999px",
    border: "1px solid #ddd",
    backgroundColor: "#f8f8f8",
    color: "#333",
    padding: "6px 14px",
    fontWeight: 500,
  } as React.CSSProperties;

  if (screen === "Desktop") {
    return (
      <div className="grid grid-cols-3 border-t border-b py-3 px-6 bg-gray-50 rounded-md shadow-sm">
        {/* Bộ lọc */}
        <div className="flex justify-center items-center space-x-4 pr-6 border-r border-gray-300">
          <SearchIcon sx={{ color: "#666" }} />
          <Button style={filterButtonStyle} onClick={openSidebar}>
            Bộ lọc
          </Button>
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                key="sidebar"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.4 }}
                className="z-50"
              >
                <SidebarFilter />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-center items-center space-x-4 px-6">
          <button onClick={() => setCols(3)}>
            <GridViewIcon
              sx={{ fontSize: 30 }}
              className={cols === 3 ? "text-blue-500" : "text-gray-400"}
            />
          </button>
          <button onClick={() => setCols(4)}>
            <AppsOutlinedIcon
              sx={{ fontSize: 30 }}
              className={cols === 4 ? "text-blue-500" : "text-gray-400"}
            />
          </button>
        </div>
        <div
          ref={sortRef}
          className="relative pl-6 border-l border-gray-300 min-h-[30px]"
        >
          <div className="absolute inset-0 flex justify-center items-center space-x-2">
            <SortIcon sx={{ color: "#666" }} />
            <button
              onClick={() => setSortProduct((prev) => !prev)}
              className="font-medium"
            >
              Sắp xếp
            </button>
          </div>
          {sortProduct && (
            <div className="mt-8 flex justify-end">
              <SortProduct />
            </div>
          )}
        </div>
      </div>
    );
  }
  if (screen === "Mobile") {
    return (
      <div className="bg-gray-50 rounded-md shadow-sm">
        <div className="grid grid-cols-2 py-3 px-6 border-t border-b">
          <div className="flex justify-center items-center space-x-4 pr-6 border-r border-gray-300">
            <SearchIcon sx={{ color: "#666" }} />
            <Button style={filterButtonStyle} onClick={openSidebar}>
              Bộ lọc
            </Button>
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.div
                  key="sidebar"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className="z-50"
                >
                  <SidebarFilter />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            ref={sortRef}
            className="relative pl-6 border-l border-gray-300 min-h-[30px]"
          >
            <div className="absolute inset-0 flex justify-center items-center space-x-2">
              <SortIcon sx={{ color: "#666" }} />
              <button
                onClick={() => setSortProduct((prev) => !prev)}
                className="font-medium"
              >
                Sắp xếp
              </button>
            </div>
            {sortProduct && (
              <div className="mt-8 flex justify-end">
                <SortProduct />
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-between items-center px-4 py-2">
          <div className="text-sm font-medium text-gray-700">545 sản phẩm</div>
          <div className="flex gap-3">
            <button onClick={() => setCols(1)}>
              <GridViewIcon
                sx={{ fontSize: 28 }}
                className={cols === 1 ? "text-blue-500" : "text-gray-400"}
              />
            </button>
            <button onClick={() => setCols(2)}>
              <AppsOutlinedIcon
                sx={{ fontSize: 28 }}
                className={cols === 2 ? "text-blue-500" : "text-gray-400"}
              />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};
