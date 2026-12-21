const stats = [
  ["48,200+", "Active investors"],
  ["$312M", "Total invested"],
  ["$198M", "Profits paid out"],
  ["120+", "Countries served"],
];

export default function Stats() {
  return (
    <section className="bg-white py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 md:grid-cols-4">
        {stats.map(([n, l]) => (
          <div key={l} className="text-center">
            <p className="text-3xl font-extrabold text-blue-600 sm:text-4xl">{n}</p>
            <p className="mt-1 text-sm font-medium text-slate-500">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
