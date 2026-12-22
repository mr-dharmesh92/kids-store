import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

function PageWrapper() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(244,114,182,0.16),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.14),_transparent_25%),linear-gradient(135deg,_#fffdfd_0%,_#fff7fb_100%)]">
      
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Header
        onMenuToggle={() => setSidebarOpen((prev) => !prev)}
      />

      <div className="relative flex min-h-screen flex-col lg:ml-[340px] lg:w-[calc(100%-340px)]">
        
        <main className="flex-1 pt-[80px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
            }}
            className="relative w-full"
          >
            <Outlet />
          </motion.div>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default PageWrapper;