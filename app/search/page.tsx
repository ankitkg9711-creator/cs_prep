"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { search, type SearchResult } from "@/lib/search";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    setResults(search(q, 50));
  }, [q]);

  return (
    <div>
      <Breadcrumbs items={[{ label: "Search" }]} />
      <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
        Search
      </h1>
      <p className="mt-2 text-muted-fg">Find any subject, chapter, or lesson instantly.</p>

      <div className="mt-6 flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
        <SearchIcon className="w-5 h-5 text-muted" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search…"
          className="flex-1 bg-transparent outline-none placeholder:text-muted"
        />
      </div>

      <div className="mt-6">
        {!q ? (
          <p className="text-sm text-muted-fg">
            Start typing to search across the whole platform.
          </p>
        ) : results.length === 0 ? (
          <p className="text-sm text-muted-fg">No results for "{q}".</p>
        ) : (
          <ul className="divide-y divide-border rounded-xl border border-border bg-surface overflow-hidden">
            {results.map((r) => (
              <li key={`${r.type}-${r.id}`}>
                <Link href={r.href} className="block px-4 py-3 hover:bg-surface-2">
                  <div className="text-xs uppercase tracking-wider text-muted mb-0.5">
                    {r.type}
                  </div>
                  <div className="font-medium">{r.title}</div>
                  <div className="text-xs text-muted-fg line-clamp-1">{r.description}</div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
