import BrandLogo from "../shared/BrandLogo";

type AdminSidebarProps = {
  items: string[];
};

export default function AdminSidebar({ items }: AdminSidebarProps) {
  return (
    <aside className="relative overflow-hidden border-b border-white/10 bg-slate-950 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_35%),linear-gradient(180deg,rgba(2,6,23,0.96),rgba(15,23,42,0.92))]" />
      <div className="relative flex h-full flex-col px-6 py-8">
        <BrandLogo theme="dark" size="compact" subtitle="Panel interno" />

        <nav className="mt-8 grid gap-2">
          {items.map((item, index) => {
            const active = index === 0;

            return (
              <button
                key={item}
                type="button"
                className={[
                  "flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition",
                  active
                    ? "bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20"
                    : "bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                <span>{item}</span>
                <span
                  className={[
                    "rounded-full px-2 py-0.5 text-[11px]",
                    active ? "bg-slate-950/10 text-slate-900" : "bg-white/10 text-slate-300",
                  ].join(" ")}
                >
                  {index + 1}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 rounded-[1.75rem] border border-cyan-300/20 bg-cyan-400/10 p-5 backdrop-blur">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-200">Turno activo</p>
          <p className="mt-3 text-2xl font-black">Operación estable</p>
          <p className="mt-2 text-sm leading-6 text-slate-200">
            92% de entregas en tiempo y disponibilidad alta de hielo y arcones.
          </p>
        </div>
      </div>
    </aside>
  );
}