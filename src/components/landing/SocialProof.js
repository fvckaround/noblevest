"use client";
import { useEffect, useState, useMemo } from "react";
import { TrendingUp } from "lucide-react";

const places = [
  ["Mumbai", "India"], ["Zurich", "Switzerland"], ["London", "United Kingdom"], ["Lisbon", "Portugal"], ["Toronto", "Canada"], ["Berlin", "Germany"],
  ["Singapore", "Singapore"], ["Sao Paulo", "Brazil"], ["Vienna", "Austria"], ["Dublin", "Ireland"], ["Chicago", "USA"], ["Sydney", "Australia"],
  ["Madrid", "Spain"], ["Paris", "France"], ["Istanbul", "Turkey"], ["Mexico City", "Mexico"], ["Manila", "Philippines"], ["Jakarta", "Indonesia"],
  ["Houston", "USA"], ["New York", "USA"], ["Amsterdam", "Netherlands"], ["Milan", "Italy"], ["Tokyo", "Japan"], ["Stockholm", "Sweden"],
];
const actions = [
  ["A trader just invested", "live trading"],
  ["A member just deposited", "new deposit"],
  ["A member just withdrew", "payout sent"],
  ["A trader just activated a plan with", "live trading"],
  ["A member just received a payout of", "payout sent"],
];
const amounts = [100, 250, 500, 750, 1000, 1250, 1750, 2000, 2500, 3200, 4500, 5000, 8000, 12000, 20000];

function build() {
  return Array.from({ length: 100 }, () => {
    const [city, country] = places[Math.floor(Math.random() * places.length)];
    const [text, tag] = actions[Math.floor(Math.random() * actions.length)];
    const amount = amounts[Math.floor(Math.random() * amounts.length)];
    const mins = 1 + Math.floor(Math.random() * 58);
    return { text, tag, amount, place: `${city}, ${country}`, time: mins === 1 ? "just now" : `${mins} min ago` };
  });
}

export default function SocialProof() {
  const events = useMemo(() => (typeof window === "undefined" ? [] : build()), []);
  const [current, setCurrent] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!events.length) return;
    let i = Math.floor(Math.random() * events.length);
    let hide, next;
    const cycle = () => {
      setCurrent(events[i % events.length]);
      i++;
      setShow(true);
      hide = setTimeout(() => setShow(false), 6000);
      next = setTimeout(cycle, 10000 + Math.random() * 8000);
    };
    const start = setTimeout(cycle, 4000);
    return () => { clearTimeout(start); clearTimeout(hide); clearTimeout(next); };
  }, [events]);

  if (!show || !current) return null;
  return (
    <div className="pop-in notranslate fixed bottom-24 left-3 z-40 w-[calc(100%-6rem)] max-w-xs rounded-2xl border border-white/10 bg-ink-900/95 p-4 text-white shadow-2xl backdrop-blur sm:bottom-24 sm:left-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink-800 text-blue-400"><TrendingUp size={20} /></span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Live Trading Activity</p>
          <p className="truncate text-xs text-slate-400">NobleVest &middot; {current.time}</p>
        </div>
        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_#60a5fa]" />
      </div>
      <p className="mt-3 text-sm text-slate-300">{current.text}</p>
      <p className="mt-1 text-3xl font-extrabold text-blue-400">${current.amount.toLocaleString()}</p>
      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-300">
        <span>🌍 {current.place}</span>
        <span className="text-slate-500">{current.tag}</span>
      </div>
    </div>
  );
}
