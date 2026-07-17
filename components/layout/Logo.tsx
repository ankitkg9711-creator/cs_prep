import Link from "next/link";

interface Props {
  showWordmark?: boolean;
  className?: string;
}

export function Logo({ showWordmark = true, className = "" }: Props) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 font-display font-semibold tracking-tight ${className}`}
      aria-label="DSSSB TGT Computer Science — Home"
    >
      <span className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary via-primary to-accent shadow-soft ring-1 ring-white/10 flex items-center justify-center overflow-hidden">
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Stylised chevron + book: knowledge + code */}
          <path d="M10 10 L5 16 L10 22" />
          <path d="M22 10 L27 16 L22 22" />
          <path d="M18 8 L14 24" />
        </svg>
        <span className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity" />
      </span>
      {showWordmark && (
        <span className="hidden sm:flex flex-col leading-none">
          <span className="text-[15px]">DSSSB TGT</span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-fg">
            Computer Science
          </span>
        </span>
      )}
    </Link>
  );
}
