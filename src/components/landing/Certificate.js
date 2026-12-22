"use client";
import { useEffect, useState } from "react";
import { BadgeCheck, FileText, Download, X } from "lucide-react";

// Put your files in the /public folder:
//   public/noblecert.png  or  public/certificate.jpg   (or .png / .jpeg / .webp)  -> the certificate photo
//   public/certificate.pdf                              -> the PDF version
const NAMES = ["certificate", "certificates", "noblecert", "cert"];
const EXTS = ["jpg", "png", "jpeg", "webp"];
const IMAGES = NAMES.flatMap((n) => EXTS.map((e) => `/${n}.${e}`));
const PDFS = NAMES.map((n) => `/${n}.pdf`);

export default function Certificate() {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [img, setImg] = useState("");
  const [pdf, setPdf] = useState("");

  useEffect(() => {
    if (!open || checked) return;
    let alive = true;
    (async () => {
      for (const src of IMAGES) {
        try {
          const r = await fetch(src, { method: "HEAD", cache: "no-store" });
          if (r.ok && (r.headers.get("content-type") || "").startsWith("image/")) { if (alive) setImg(src); break; }
        } catch {}
      }
      for (const src of PDFS) {
        try {
          const r = await fetch(src, { method: "HEAD", cache: "no-store" });
          if (r.ok && (r.headers.get("content-type") || "").includes("pdf")) { if (alive) setPdf(src); break; }
        } catch {}
      }
      if (alive) setChecked(true);
    })();
    return () => { alive = false; };
  }, [open, checked]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <section id="certificate" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600"><BadgeCheck size={30} /></span>
        <p className="mt-4 text-sm font-bold uppercase tracking-widest text-blue-600">Company certificate</p>
        <h2 className="mt-2 text-2xl font-extrabold text-ink-900 sm:text-3xl">Our registration certificate</h2>
        <p className="mt-3 text-slate-600">Click the button below to view our official company certificate.</p>
        <button onClick={() => setOpen(true)} className="btn-primary mt-6 inline-flex items-center gap-2">
          <FileText size={18} /> View certificate
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4" onClick={() => setOpen(false)} role="dialog" aria-modal="true">
          <div className="relative max-h-[92vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200">
              <X size={18} />
            </button>
            <h3 className="px-2 pb-3 pr-12 text-lg font-bold text-ink-900">Company certificate</h3>
            {!checked ? (
              <p className="py-16 text-center text-sm text-slate-500">Loading...</p>
            ) : img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img} alt="NobleVest company certificate" className="mx-auto h-auto w-full rounded-xl" />
            ) : pdf ? (
              <iframe src={pdf} title="Company certificate" className="h-[70vh] w-full rounded-xl border" />
            ) : (
              <p className="py-16 text-center text-sm text-slate-500">The certificate will be available here soon.</p>
            )}
            {pdf && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <a href={pdf} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2"><FileText size={18} /> Open PDF</a>
                <a href={pdf} download="NobleVest-Certificate.pdf" className="btn-ghost inline-flex items-center gap-2"><Download size={18} /> Download</a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
