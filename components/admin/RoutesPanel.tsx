import type { AdminRoute } from "../../lib/mock-data";

type RoutesPanelProps = {
  routes: AdminRoute[];
};

export default function RoutesPanel({ routes }: RoutesPanelProps) {
  return (
    <section className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/30 backdrop-blur">
      <h2 className="text-xl font-black text-white">Rutas de hoy</h2>
      <div className="mt-5 grid gap-4">
        {routes.map((route) => (
          <div key={route.name} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">{route.name}</p>
              <p className="text-sm font-bold text-cyan-200">{route.progress}</p>
            </div>
            <div className="mt-3 h-2.5 rounded-full bg-white/10">
              <div
                className="h-2.5 rounded-full bg-linear-to-r from-cyan-300 via-sky-300 to-white"
                style={{ width: route.width }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}