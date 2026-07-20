import Link from "next/link";
import { BrandMark } from "./BrandMark";

interface Props {
  showWordmark?: boolean;
  className?: string;
}

export function Logo({ showWordmark = true, className = "" }: Props) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 font-display font-semibold tracking-tight ${className}`}
      aria-label="CS Prep — Home"
    >
      <span className="relative w-9 h-9 rounded-xl shadow-soft ring-1 ring-white/10 flex items-center justify-center overflow-hidden">
        <BrandMark className="w-9 h-9" />
        <span className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </span>
      {showWordmark && (
        <span className="hidden sm:flex flex-col leading-none">
          <span className="text-[15px]">CS Prep</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-fg">
            Computer Science
          </span>
        </span>
      )}
    </Link>
  );
}
