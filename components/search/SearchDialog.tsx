"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { search, type SearchResult } from "@/lib/search";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: Props) {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    setResults(search(q, 30));
  }, [q]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Global "/" shortcut opens search — bound at document via a small effect on client.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        !open &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        // Signal via custom event so consumer can open.
        window.dispatchEvent(new CustomEvent("dsssb-cs:open-search"));
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl mt-20 mx-4 bg-surface border border-border rounded-2xl shadow-elevated overflow-hidden animate-slide-up">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <SearchIcon className="w-5 h-5 text-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search lessons, chapters, subjects…"
            className="flex-1 bg-transparent outline-none placeholder:text-muted"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="p-1 rounded-md hover:bg-surface-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {q && results.length === 0 && (
            <div className="p-6 text-sm text-muted-fg text-center">
              No results for "{q}". Try a different keyword.
            </div>
          )}
          {!q && (
            <div className="p-6 text-sm text-muted-fg text-center">
              Start typing to search across subjects, chapters, and lessons.
            </div>
          )}
          <ul className="divide-y divide-border">
            {results.map((r) => (
              <li key={`${r.type}-${r.id}`}>
                <Link
                  href={r.href}
                  onClick={onClose}
                  className="block px-4 py-3 hover:bg-surface-2"
                >
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted mb-1">
                    <span>{r.type}</span>
                  </div>
                  <div className="font-medium text-sm">{r.title}</div>
                  <div className="text-xs text-muted-fg line-clamp-1">{r.description}</div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
