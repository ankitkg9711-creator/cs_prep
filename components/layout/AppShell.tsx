"use client";

import { useState } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { MobileDrawer } from "./MobileDrawer";
import { Footer } from "./Footer";
import { SearchDialog } from "@/components/search/SearchDialog";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-dvh flex flex-col">
      <Header
        onOpenDrawer={() => setDrawerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <div className="flex-1 flex w-full">
        <Sidebar />
        <main id="main" className="flex-1 min-w-0">
          <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8 py-6 lg:py-10 animate-fade-in">
            {children}
          </div>
        </main>
      </div>
      <Footer />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
