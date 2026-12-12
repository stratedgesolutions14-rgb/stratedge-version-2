import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { OffscreenPauser } from "@/components/layout/OffscreenPauser";
import type { ReactNode } from "react";

/** The marketing site navbar + footer around every page. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <OffscreenPauser />
    </>
  );
}
