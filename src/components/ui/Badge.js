const map = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-blue-100 text-blue-700",
  completed: "bg-blue-100 text-blue-700",
  active: "bg-sky-100 text-sky-700",
  rejected: "bg-rose-100 text-rose-700",
  failed: "bg-rose-100 text-rose-700",
  none: "bg-slate-100 text-slate-600",
  suspended: "bg-rose-100 text-rose-700",
};

export default function Badge({ status, children }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${map[status] || "bg-slate-100 text-slate-600"}`}>
      {children || status}
    </span>
  );
}
