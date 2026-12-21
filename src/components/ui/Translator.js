"use client";
import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

const LANGS = [
  ["en","English"],["es","Spanish"],["fr","French"],["de","German"],["pt","Portuguese"],["it","Italian"],["nl","Dutch"],["ru","Russian"],
  ["zh-CN","Chinese (Simplified)"],["zh-TW","Chinese (Traditional)"],["ja","Japanese"],["ko","Korean"],["ar","Arabic"],["hi","Hindi"],["bn","Bengali"],
  ["ur","Urdu"],["tr","Turkish"],["pl","Polish"],["uk","Ukrainian"],["vi","Vietnamese"],["th","Thai"],["id","Indonesian"],["ms","Malay"],["fil","Filipino"],
  ["sw","Swahili"],["yo","Yoruba"],["ig","Igbo"],["ha","Hausa"],["zu","Zulu"],["xh","Xhosa"],["af","Afrikaans"],["am","Amharic"],["so","Somali"],["sn","Shona"],
  ["el","Greek"],["he","Hebrew"],["fa","Persian"],["cs","Czech"],["sk","Slovak"],["hu","Hungarian"],["ro","Romanian"],["bg","Bulgarian"],["sr","Serbian"],
  ["hr","Croatian"],["sl","Slovenian"],["lt","Lithuanian"],["lv","Latvian"],["et","Estonian"],["fi","Finnish"],["sv","Swedish"],["no","Norwegian"],["da","Danish"],
  ["is","Icelandic"],["ga","Irish"],["cy","Welsh"],["ca","Catalan"],["eu","Basque"],["gl","Galician"],["mt","Maltese"],["sq","Albanian"],["mk","Macedonian"],
  ["bs","Bosnian"],["be","Belarusian"],["ka","Georgian"],["hy","Armenian"],["az","Azerbaijani"],["kk","Kazakh"],["uz","Uzbek"],["ky","Kyrgyz"],["tg","Tajik"],
  ["mn","Mongolian"],["ne","Nepali"],["si","Sinhala"],["ta","Tamil"],["te","Telugu"],["kn","Kannada"],["ml","Malayalam"],["mr","Marathi"],["gu","Gujarati"],
  ["pa","Punjabi"],["my","Myanmar (Burmese)"],["km","Khmer"],["lo","Lao"],["ps","Pashto"],["ku","Kurdish"],["jw","Javanese"],["la","Latin"],
];

function setCookie(value) {
  const host = window.location.hostname;
  document.cookie = `googtrans=${value};path=/`;
  document.cookie = `googtrans=${value};path=/;domain=${host}`;
}

export default function Translator() {
  const [lang, setLang] = useState("en");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const m = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
    if (m) setLang(m[1]);
    window.googleTranslateElementInit = () => {
      // eslint-disable-next-line no-undef
      new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
    };
    if (!document.getElementById("gt-script")) {
      const s = document.createElement("script");
      s.id = "gt-script";
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  function choose(code) {
    setCookie(code === "en" ? "/en/en" : `/en/${code}`);
    setLang(code);
    setOpen(false);
    window.location.reload();
  }

  return (
    <div className="notranslate fixed left-4 top-1/2 z-40 -translate-y-1/2" translate="no">
      <div id="google_translate_element" className="hidden" />
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change language"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ink-900 text-blue-400 shadow-lg ring-1 ring-blue-500/40 transition hover:scale-105"
      >
        <Globe size={20} />
      </button>
      {open && (
        <div className="absolute left-14 top-1/2 max-h-80 w-56 -translate-y-1/2 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl">
          {LANGS.map(([code, name]) => (
            <button
              key={code}
              onClick={() => choose(code)}
              className={`block w-full rounded-lg px-3 py-1.5 text-left text-sm hover:bg-blue-50 ${lang === code ? "bg-blue-50 font-bold text-blue-700" : "text-slate-700"}`}
            >
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
