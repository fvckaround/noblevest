import Link from "next/link";
import Logo from "./Logo";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="relative"><Logo /></div>
        <div className="relative">
          <h2 className="text-4xl font-extrabold leading-tight">Your wealth,<br /><span className="text-blue-400">growing every day.</span></h2>
          <p className="mt-4 max-w-md text-slate-300">Join thousands of investors earning daily returns with transparent plans and fast withdrawals.</p>
        </div>
        <p className="relative text-xs text-slate-500">&copy; {new Date().getFullYear()} NobleVest</p>
      </div>
      <div className="flex items-center justify-center bg-slate-50 px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo dark /></div>
          <h1 className="text-3xl font-extrabold text-ink-900">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>}
          <p className="mt-8 text-center text-xs text-slate-400"><Link href="/" className="hover:text-blue-600">&larr; Back to website</Link></p>
        </div>
      </div>
    </div>
  );
}
