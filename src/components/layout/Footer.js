import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import Logo from "@/components/ui/Logo";

const WA = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "447947173257").replace(/\D/g, "");

export default function Footer() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@noblevest.com";
  return (
    <footer className="bg-ink-950 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            NobleVest is a modern crypto investment platform built on transparency, disciplined risk management and fast, reliable payouts.
          </p>
          <a href={`mailto:${email}`} className="mt-5 inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
            <Mail size={16} /> {email}
          </a>
          <a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
            <MessageCircle size={16} /> WhatsApp: +{WA.replace(/^(\d{2})(\d{4})(\d+)$/, "$1 $2 $3")}
          </a>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Company</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/#about" className="hover:text-blue-400">About</Link></li>
            <li><Link href="/plans" className="hover:text-blue-400">Investment plans</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400">Contact</Link></li>
            <li><Link href="/login" className="hover:text-blue-400">Client login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Legal</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/privacy" className="hover:text-blue-400">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-blue-400">Terms of service</Link></li>
            <li><Link href="/risk-disclosure" className="hover:text-blue-400">Risk disclosure</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs">
        &copy; {new Date().getFullYear()} NobleVest. All rights reserved. Cryptocurrency investments carry risk; past performance does not guarantee future results.
      </div>
    </footer>
  );
}
