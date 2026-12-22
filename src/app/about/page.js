import PublicShell from "@/components/layout/PublicShell";
import About from "@/components/landing/About";

export const metadata = { title: "About Us - NobleVests" };

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="bg-ink-950 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">About NobleVests</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">Who we are, what we do and why investors trust us.</p>
      </section>
      <About standalone />
    </PublicShell>
  );
}
