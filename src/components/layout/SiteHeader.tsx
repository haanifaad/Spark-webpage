"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MagneticButton, SPARK_EASE } from "@/components/motion/MotionPrimitives";
import { SiteSearch } from "@/components/ui/SearchModal";
import { PRIMARY_NAV, PRODUCT } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape" && menuOpen) {
        e.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 h-[var(--nav-height)] transition-all duration-300",
        scrolled
          ? "border-b border-white/[0.08] bg-[#050507]/85 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-full max-w-[var(--container-max)] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-offset-4"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12] transition-colors group-hover:border-[#ff5a1f]/60">
            <Image
              src="/brand/spark-logo.png"
              alt="SPARK 2.0"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-[0.14em] text-[#f5f5f7]">
              SPARK <span className="text-[#ff5a1f]">2.0</span>
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-[#8c8c99] uppercase">
              {PRODUCT.organization}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors",
                  active
                    ? "text-[#f5f5f7]"
                    : "text-[#a1a1ad] hover:text-[#f5f5f7]",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.35, ease: SPARK_EASE }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#ff5a1f]/35 bg-[#ff5a1f]/12"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search site (Ctrl+K)"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs text-[#a1a1ad] transition-colors hover:border-[#ff5a1f]/45 hover:text-[#f5f5f7]"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search</span>
            <kbd className="font-mono text-[10px] text-[#8c8c99]">⌘K</kbd>
          </button>
          <Link
            href="/releases"
            className="inline-flex items-center gap-1 text-xs font-mono tracking-wider text-[#a1a1ad] uppercase transition-colors hover:text-[#f5f5f7]"
          >
            {PRODUCT.releaseTag}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <MagneticButton>
            <Link
              href="/download"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff5a1f] px-4 py-2 text-sm font-medium text-white shadow-[0_0_24px_rgba(255,90,31,0.32)] transition-colors hover:bg-[#ff7a38]"
            >
              <Download className="h-4 w-4" />
              Download
            </Link>
          </MagneticButton>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0d0d12] text-[#f5f5f7] transition-colors hover:border-[#ff5a1f]/50 lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: SPARK_EASE }}
            className="border-b border-white/[0.08] bg-[#07070a]/95 px-5 py-6 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {[...PRIMARY_NAV, { label: "About", href: "/about", description: "Identity & foundation" }, { label: "Releases", href: "/releases", description: "Release history" }].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active
                        ? "border border-[#ff5a1f]/35 bg-[#ff5a1f]/12 text-[#f5f5f7]"
                        : "text-[#a1a1ad] hover:bg-white/[0.04] hover:text-[#f5f5f7]",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/download"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#ff5a1f] px-5 py-3 text-sm font-medium text-white"
              >
                <Download className="h-4 w-4" />
                Download {PRODUCT.releaseTag}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <SiteSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
