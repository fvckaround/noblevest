"use client";
import { useEffect, useState } from "react";

const FALLBACK = [
  ["Bitcoin","BTC",97000,1.2],["Ethereum","ETH",3400,0.8],["Tether","USDT",1,0],["BNB","BNB",690,-0.4],["Solana","SOL",210,2.1],["XRP","XRP",2.3,1.5],
  ["USDC","USDC",1,0],["Dogecoin","DOGE",0.38,-1.1],["Cardano","ADA",1.05,0.9],["TRON","TRX",0.26,0.3],["Avalanche","AVAX",42,1.7],["Chainlink","LINK",24,2.4],
  ["Polkadot","DOT",8.4,-0.6],["Litecoin","LTC",105,0.5],["Polygon","POL",0.55,-0.2],["Uniswap","UNI",14,1.1],
].map(([name, symbol, price, change], i) => ({ id: i, name, symbol, price, change, image: null }));

function fmt(p) {
  if (p >= 1000) return p.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (p >= 1) return p.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return p.toLocaleString("en-US", { maximumFractionDigits: 4 });
}

export default function CryptoPrices() {
  const [coins, setCoins] = useState(FALLBACK);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const r = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=40&page=1&sparkline=false&price_change_percentage=24h");
        if (!r.ok) return;
        const d = await r.json();
        if (alive && Array.isArray(d) && d.length)
          setCoins(d.map((c) => ({ id: c.id, name: c.name, symbol: c.symbol.toUpperCase(), price: c.current_price, change: c.price_change_percentage_24h || 0, image: c.image })));
      } catch {}
    }
    load();
    const t = setInterval(load, 90000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  const row = [...coins, ...coins];
  return (
    <div className="marquee overflow-hidden border-y border-blue-900/40 bg-ink-900 py-3">
      <div className="animate-marquee flex w-max gap-10 pr-10">
        {row.map((c, i) => (
          <div key={c.id + "-" + i} className="notranslate flex items-center gap-2.5 whitespace-nowrap text-sm">
            {c.image ? <img src={c.image} alt="" className="h-5 w-5 rounded-full" /> : <span className="h-5 w-5 rounded-full bg-blue-500/30" />}
            <span className="font-bold text-white">{c.symbol}</span>
            <span className="text-slate-300">${fmt(c.price)}</span>
            <span className={c.change >= 0 ? "text-blue-400" : "text-rose-400"}>
              {c.change >= 0 ? "▲" : "▼"} {Math.abs(c.change).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
