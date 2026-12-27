"use client";

import { ArrowRight, Download, FileText, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CAPABILITY_DOMAINS } from "@/data/capabilities";
import { ALL_ROUTES } from "@/data/site";

type SearchResult = {
  id: string;
  label: string;
  description: string;
  href: string;
  group: "Page" | "Capability" | "Download";
};

export function SiteSearch({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SearchResult[]>(() => {
    const pages: SearchResult[] = ALL_ROUTES.map((r) => ({
      id: `route-${r.href}`,
      label: r.label,
      description: r.description,
      href: r.href,
      group: r.href === "/download" ? "Download" : "Page",
    }));
    const caps: SearchResult[] = CAPABILITY_DOMAINS.map((c) => ({
      id: `cap-${c.id}`,
      label: c.title,
      description: c.summary,
      href: "/capabilities",
      group: "Capability",
    }));
    return [...pages, ...caps];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const go = (item: SearchResult | undefined) => {
    if (!item) return;
    onClose();
    router.push(item.href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search SPARK 2.0"
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0d0d12] shadow-2xl"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            onClose();
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(0, i - 1));
          } else if (e.key === "Enter") {
            e.preventDefault();
            go(filtered[activeIndex]);
          }
        }}
      >
        <div className="flex items-center gap-2.5 border-b border-white/[0.08] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#8c8c99]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, capabilities, docs, downloads…"
            className="flex-1 bg-transparent text-sm text-[#f5f5f7] placeholder-[#8c8c99] focus:outline-none"
          />
          <kbd className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#8c8c99]">
            Esc
          </kbd>
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#8c8c99] hover:bg-white/[0.06] hover:text-[#f5f5f7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#8c8c99]">
              No matching results for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => go(item)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                    active
                      ? "bg-[#ff5a1f]/14 text-[#f5f5f7]"
                      : "text-[#a1a1ad] hover:bg-white/[0.04]"
                  }`}
                >
                  {item.group === "Download" ? (
                    <Download className="h-4 w-4 shrink-0 text-[#ff7a38]" />
                  ) : (
                    <FileText className="h-4 w-4 shrink-0 text-[#8c8c99]" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-[#f5f5f7]">
                      {item.label}
                    </div>
                    <div className="truncate text-xs text-[#8c8c99]">
                      {item.description}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#8c8c99]">
                    {item.group}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#8c8c99]" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
