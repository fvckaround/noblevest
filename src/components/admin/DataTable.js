"use client";
import { useState } from "react";
import Spinner from "@/components/ui/Spinner";

export default function DataTable({ columns, rows, loading, empty = "Nothing here yet.", searchKeys = [] }) {
  const [q, setQ] = useState("");
  if (loading) return <Spinner />;
  const filtered = q
    ? rows.filter((r) => searchKeys.some((k) => String(k.split(".").reduce((o, p) => o?.[p], r) || "").toLowerCase().includes(q.toLowerCase())))
    : rows;
  return (
    <div className="card overflow-hidden">
      {searchKeys.length > 0 && (
        <div className="border-b border-slate-100 p-4"><input className="input max-w-xs" placeholder="Search..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
      )}
      <div className="overflow-x-auto">
        {filtered.length === 0 ? <p className="py-14 text-center text-sm text-slate-500">{empty}</p> : (
          <table className="w-full">
            <thead className="bg-slate-50"><tr>{columns.map((c) => <th key={c.label} className="th">{c.label}</th>)}</tr></thead>
            <tbody>{filtered.map((r) => (
              <tr key={r._id} className="border-t border-slate-100">{columns.map((c) => <td key={c.label} className="td">{c.render(r)}</td>)}</tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>
  );
}
