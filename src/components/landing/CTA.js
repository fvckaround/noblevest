import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-gradient-to-br from-blue-600 to-blue-800 py-16">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Ready to grow your portfolio?</h2>
        <p className="mt-4 text-blue-100">Join thousands of investors already earning with NobleVest.</p>
        <Link href="/signup" className="inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 text-base font-bold text-blue-700 transition hover:bg-blue-50 mt-8">Create free account</Link>
      </div>
    </section>
  );
}
