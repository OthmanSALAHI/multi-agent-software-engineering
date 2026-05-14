"use client";

import { useAppStore } from "@/lib/store";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import MainWorkspace from "@/components/layout/MainWorkspace";
import RightPanel from "@/components/layout/RightPanel";
import { cn } from "@/lib/utils";

export default function Home() {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="min-h-screen bg-background-main text-text-primary">
      <Sidebar />

      <main
        className={cn(
          "min-h-screen transition-all duration-300 ease-in-out flex flex-col",
          sidebarOpen ? "ml-[260px]" : "ml-[72px]"
        )}
      >
        <Header />

        <div className="flex-1 flex overflow-hidden">
          <MainWorkspace />
          <RightPanel />
        </div>
      </main>
    </div>
  );
}