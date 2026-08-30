import { Outlet } from "@tanstack/react-router";

import { AgeGate } from "@/components/AgeGate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AgeGate />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
