
import React, { useState, useEffect } from "react";

import { Outlet } from "react-router-dom";
import { Sidebar } from "../../components/admin_dashboard/side_bar";
import { HeaderAdmin } from "../../components/admin_dashboard/header";

export const AdminLayout: React.FC = () => {
  const [isDark, setIsDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [isDark]);


  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <aside className={`${sidebarOpen ? "w-72" : "w-20"} transition-width duration-300`}>
        <Sidebar open={sidebarOpen}  />
      </aside>
      <div className="flex-1 flex flex-col">
        <HeaderAdmin
          isDark={isDark}
          setIsDark={setIsDark}
          toggleSidebar={toggleSidebar}
        />
        <main className="p-4 ml-0 md:ml-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
