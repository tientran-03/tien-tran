import React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import { ProductSidebar } from "../../product_sidebar";
import { SearchSideBar } from "../../search_sidebar_mobile/search-sidebar-mobile";

interface Props {
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;
  searchSideBarOpen: boolean;
  setSearchSideBarOpen: (val: boolean) => void;
}
export const MobileHeader: React.FC<Props> = ({
  sidebarOpen,
  setSidebarOpen,
  searchSideBarOpen,
  setSearchSideBarOpen,
}) => {
  return (
    <div className="bg-white justify-between items-center flex gap-3 p-2 shadow-md">
      <div className="relative">
        <div
          className="ml-6 cursor-pointer"
          onClick={() => setSidebarOpen(true)}
        >
          <MenuIcon className="w-6 h-6" />
        </div>
        {sidebarOpen && (
          <div onClick={() => setSidebarOpen(false)}>
            <ProductSidebar />
          </div>
        )}
      </div>
      <div>
        <img
          src="/logo/logo.png"
          alt="Logo"
          className="ml-10 h-12 w-auto object-contain"
        />
      </div>
      <div className="flex gap-3 px-4">
        <ShoppingCartIcon />
        <div
          className="cursor-pointer"
          onClick={() => setSearchSideBarOpen(true)}
        >
          <SearchIcon />
        </div>
        {searchSideBarOpen && (
          <div onClick={() => setSearchSideBarOpen(false)}>
            <SearchSideBar />
          </div>
        )}
      </div>
    </div>
  );
};
