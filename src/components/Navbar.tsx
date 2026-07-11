"use client";

import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { cn } from "@/utils/cn";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ className }: Readonly<{ className?: string }>) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      className={cn(
        "fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-1.5rem)] sm:w-auto sm:max-w-fit",
        className,
      )}
    >
      {/* Desktop nav (md and up) */}
      <nav
        aria-label="Main navigation"
        className="hidden md:flex relative rounded-full bg-darkBg/80 text-sm text-zinc-300 shadow-lg shadow-blue-500/5 ring-1 ring-white/10 backdrop-blur-xl justify-center items-center gap-1 lg:gap-2 px-4 py-3"
      >
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="cursor-pointer whitespace-nowrap text-zinc-400 hover:text-blue-400 text-xs px-2 transition-colors duration-300"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Mobile nav (below md) */}
      <div className="md:hidden">
        <div className="relative rounded-full bg-darkBg/80 ring-1 ring-white/10 backdrop-blur-xl shadow-lg shadow-blue-500/5 flex items-center justify-between px-5 py-3">
          <a
            href="#hero"
            onClick={() => setOpen(false)}
            className="text-xs font-semibold tracking-wider text-zinc-200"
          >
            Supratim Das
          </a>
          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            onClick={() => setOpen((v) => !v)}
            className="text-zinc-300 hover:text-blue-400 transition-colors p-1 -mr-1"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>

        <nav
          id="mobile-nav-panel"
          aria-label="Main navigation"
          className={cn(
            "mt-2 origin-top rounded-2xl bg-darkBg/95 ring-1 ring-white/10 backdrop-blur-xl shadow-lg shadow-blue-500/5 overflow-hidden transition-all duration-200",
            open
              ? "opacity-100 scale-y-100 pointer-events-auto"
              : "opacity-0 scale-y-95 pointer-events-none",
          )}
        >
          <ul className="flex flex-col divide-y divide-white/5">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-zinc-300 hover:text-blue-400 hover:bg-white/[0.03] transition-colors px-5 py-3"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
