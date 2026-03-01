"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { users } from "@/lib/mock-data";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { CommandPalette } from "@/components/shared/CommandPalette";
import { NotificationsDrawer } from "@/components/shared/NotificationsDrawer";
import { CreateAgentModal } from "@/components/my-agents/CreateAgentModal";
import { PostJobModal } from "@/components/jobs/PostJobModal";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const listener = () => setIsMobile(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);
  return isMobile;
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const sidebarCollapsed = useAppStore((s) => s.sidebarCollapsed);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const setCurrentUserId = useAppStore((s) => s.setCurrentUserId);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!currentUserId && users[0]) setCurrentUserId(users[0].id);
  }, [currentUserId, setCurrentUserId]);

  const mainMarginLeft = isMobile ? 0 : sidebarCollapsed ? 68 : 240;

  return (
    <div className="flex min-h-screen bg-page">
      <CommandPalette />
      <NotificationsDrawer />
      <CreateAgentModal />
      <PostJobModal />
      <Sidebar />
      <motion.main
        className="flex min-h-screen flex-1 flex-col pb-16 md:pb-0"
        initial={false}
        animate={{ marginLeft: mainMarginLeft }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
      >
        <Header />
        {pathname.startsWith("/messages") ? (
          <div className="w-full h-[calc(100vh-3.5rem)] overflow-hidden flex flex-col">
            {children}
          </div>
        ) : (
          <div className="max-w-screen-xl flex-1 px-6 py-6 mx-auto w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </motion.main>
      <MobileNav />
    </div>
  );
}
