import { Footer, PageHeader, TopBar } from "../../components";
import { FloatingIcons } from "../../components/floating_icons/floating-icon";
import { ForkliftServices } from "../../components/forklift-services/forklift_services";

import { ColsProvider } from "../../hooks";

import { Outlet } from "react-router-dom";

export const MainLayout: React.FC = () => {
  return (
    <ColsProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <header className="fixed top-0 left-0 z-50 right-0 mb-6">
          <TopBar />
          <PageHeader />
        </header>
        <main className="flex-1 pt-[150px]">
          <Outlet />
        </main>
        <footer className="w-full">
          <Footer />
        </footer>
        <div>
          <FloatingIcons/>
        </div>
      </div>
    </ColsProvider>
  );
};
