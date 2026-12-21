"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";

const links = [
  { href: "/#about", label: "About" },
  { href: "/plans", label: "Plans" },
  { href: "/#how", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-slate-300 transition hover:text-blue-400">{l.label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:text-blue-400">Sign in</Link>
          <Link href="/signup" className="btn-primary">Get started</Link>
        </div>
        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="space-y-1 border-t border-white/10 bg-ink-950 px-5 py-4 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5">{l.label}</Link>
          ))}
          <div className="flex gap-3 pt-3">
            <Link href="/login" className="btn-ghost flex-1">Sign in</Link>
            <Link href="/signup" className="btn-primary flex-1">Get started</Link>
          </div>
        </div>
      )}
    </header>
  );
}
