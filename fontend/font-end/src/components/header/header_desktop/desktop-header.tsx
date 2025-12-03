import React from "react";
import { TextField } from "@mui/material";
import { Link } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import SearchIcon from "@mui/icons-material/Search";

interface Props {
  activeMenu: string | null;
  setActiveMenu: (menu: string | null) => void;
}

export const DesktopHeader: React.FC<Props> = ({ activeMenu, setActiveMenu }) => {
  return (
    <div className="flex px-8 py-3 justify-between items-center bg-gray-100 shadow-md h-20">
      {/* Logo */}
      <div className="h-full flex items-center">
        <img
          src="/logo/logo.png"
          alt="Logo"
          className="h-14 w-auto object-contain"
        />
      </div>

      <div className="flex gap-10 justify-between items-center text-gray-800 font-semibold uppercase">
        <div className="hover:text-red-600 transition-colors cursor-pointer">
          <Link to="/">Trang chủ</Link>
        </div>

        <div
          className="relative inline-block"
          onMouseEnter={() => setActiveMenu("sanpham")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="hover:text-red-600 transition-colors cursor-pointer">
          Sản phẩm
          </div>
        </div>

        <div
          className="relative inline-block"
          onMouseEnter={() => setActiveMenu("phutung")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="hover:text-red-600 transition-colors cursor-pointer">
            <Link to="forklift">Phụ Tùng Xe</Link>
          </div>
        </div>

        <Link to="/contact">
          <div className="hover:text-red-600 transition-colors cursor-pointer">
            Liên Hệ
          </div>
        </Link>

        <Link to="/news">
          <div className="hover:text-red-600 transition-colors cursor-pointer">
            Tin Tức
          </div>
        </Link>

        <div
          className="relative inline-block"
          onMouseEnter={() => setActiveMenu("dichvu")}
          onMouseLeave={() => setActiveMenu(null)}
        >
          <div className="hover:text-red-600 transition-colors cursor-pointer">
            Dịch Vụ
          </div>
        </div>
      </div>

      {/* Search + Account */}
      <div className="flex items-center gap-6">
        <div className="flex items-center bg-white border border-gray-300 rounded-full px-3 py-1 shadow-sm">
          <SearchIcon className="text-gray-500" />
          <TextField
            id="standard-basic"
            placeholder="Tìm kiếm..."
            variant="standard"
            InputProps={{
              disableUnderline: true,
              style: { color: "black" },
            }}
            className="ml-2 min-w-[160px] text-gray-800"
          />
        </div>

        <Link to="/login">
          <PersonIcon className="cursor-pointer text-gray-600 hover:text-red-600 transition-colors" />
        </Link>
      </div>
    </div>
  );
};
