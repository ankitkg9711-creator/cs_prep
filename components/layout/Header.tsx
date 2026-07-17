"use client";

import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";

interface Props {
  onOpenDrawer: () => void;
  onOpenSearch: () => void;
}

export function Header({ onOpenDrawer, onOpenSearch }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-14 items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation"
          onClick={onOpenDrawer}
          className="lg:hidden -ml-2 p-2 rounded-md hover:bg-surface-2"
        >
          <Menu className="w-5 h-5" />
        </button>

        <Logo />

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 ml-4 text-sm">
          <HeaderLink href="/subjects/">Subjects</HeaderLink>
          <HeaderLink href="/syllabus/">Syllabus</HeaderLink>
          <HeaderLink href="/dashboard/">Dashboard</HeaderLink>
          <HeaderLink href="/revision/">Revision</HeaderLink>
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenSearch}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-surface hover:bg-surface-2 text-sm text-muted-fg min-w-[200px]"
          >
            <Search className="w-4 h-4" />
            <span>Search lessons…</span>
            <kbd className="ml-auto text-[10px] px-1.5 py-0.5 rounded border border-border bg-background">
              /
            </kbd>
          </button>
          <button
            type="button"
            aria-label="Search"
            onClick={onOpenSearch}
            className="sm:hidden p-2 rounded-md hover:bg-surface-2"
          >
            <Search className="w-5 h-5" />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function HeaderLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="px-3 py-1.5 rounded-md text-foreground/80 hover:text-foreground hover:bg-surface-2 transition-colors"
    >
      {children}
    </Link>
  );
}
