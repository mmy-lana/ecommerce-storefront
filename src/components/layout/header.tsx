import * as React from "react";
import { Navbar } from "./navbar";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Minimalist Top Announcement Bar */}
      <div className="bg-zinc-950 py-2.5 px-4 text-center text-[10px] uppercase tracking-widest text-zinc-300 dark:bg-zinc-100 dark:text-zinc-950">
        Complementary Worldwide Express Delivery On Orders Above $250
      </div>
      <Navbar />
    </header>
  );
}