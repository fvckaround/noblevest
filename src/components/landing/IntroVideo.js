"use client";
import { useEffect, useState } from "react";

const ENV_URL = (process.env.NEXT_PUBLIC_INTRO_VIDEO_URL || "").trim();
const FILES = ["/intro.mp4", "/intro.webm", "/introduction.mp4", "/video.mp4"];

function embedUrl(u) {
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0`;
  const vm = u.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  return null;
}

export default function IntroVideo() {
  const [src, setSrc] = useState(ENV_URL || null);

  useEffect(() => {
    if (ENV_URL) return;
    let off = false;
    (async () => {
      for (const f of FILES) {
        try {
          const r = await fetch(f, { method: "HEAD" });
          const ct = r.headers.get("content-type") || "";
          if (r.ok && ct.startsWith("video")) { if (!off) setSrc(f); return; }
        } catch {}
      }
    })();
    return () => { off = true; };
  }, []);

  if (!src) return null;
  const embed = embedUrl(src);

  return (
    <section id="intro" className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">Introduction</p>
          <h2 className="mt-3 text-3xl font-extrabold text-ink-900 sm:text-4xl">Get to know NobleVests</h2>
          <p className="mt-4 text-slate-600">Watch a short introduction to who we are and how the platform works.</p>
        </div>
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-ink-950 shadow-xl shadow-blue-500/10">
          <div className="aspect-video w-full">
            {embed ? (
              <iframe src={embed} title="NobleVests introduction" className="h-full w-full" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
            ) : (
              <video src={src} controls playsInline preload="metadata" className="h-full w-full" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
