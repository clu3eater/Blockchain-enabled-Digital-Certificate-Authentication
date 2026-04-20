import { Outlet } from "react-router-dom";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { NetworkWarning } from "@/components/common/NetworkWarning";

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 dark:bg-[#0A0A0F] dark:text-slate-100">
      <NetworkWarning />
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
