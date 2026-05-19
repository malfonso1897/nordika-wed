type KpiCardProps = {
  label: string;
  value: string;
  detail: string;
};

export default function KpiCard({ label, value, detail }: KpiCardProps) {
  return (
    <article className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-lg shadow-slate-950/30 backdrop-blur">
      <p className="text-sm font-semibold text-slate-300">{label}</p>
      <p className="mt-4 text-4xl font-black text-white">{value}</p>
      <p className="mt-3 text-sm text-cyan-200">{detail}</p>
    </article>
  );
}