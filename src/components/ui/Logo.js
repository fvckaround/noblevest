import Link from "next/link";

// NobleVest mark: a rounded blue tile with an "N" and a rising arrow
export function LogoMark({ size = 36, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="nvLogoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill="url(#nvLogoGrad)" />
      <path d="M10 35V13l18 22V13" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 19l7-7M35.5 12h5.5v5.5" fill="none" stroke="#93c5fd" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ dark = false, href = "/" }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2.5">
      <LogoMark size={38} />
      <span className={`text-xl font-extrabold tracking-tight ${dark ? "text-ink-900" : "text-white"}`}>
        Noble<span className="text-blue-400">Vest</span>
      </span>
    </Link>
  );
}
