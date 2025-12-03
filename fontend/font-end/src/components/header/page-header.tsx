import React, { useState } from "react";
import { useScreenType } from "../../hooks";
import { DesktopHeader } from "./header_desktop/desktop-header";
import { MobileHeader } from "./header-mobile/mobile-header";
import { AnimatePresence, motion } from "framer-motion";
;

export const PageHeader: React.FC = () => {
  const screen = useScreenType();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchSideBarOpen, setSearchSideBarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={screen}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        exit={{ scaleX: 0 }}
        transition={{ duration: 0.4 }}
        style={{ originX: 0 }}
      >
        {screen === "Desktop" ? (
          <DesktopHeader
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
        ) : (
          <MobileHeader
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            searchSideBarOpen={searchSideBarOpen}
            setSearchSideBarOpen={setSearchSideBarOpen}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
