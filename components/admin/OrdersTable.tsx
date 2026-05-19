import type { AdminOrder } from "../../lib/mock-data";

type OrdersTableProps = {
  orders: AdminOrder[];
  statusStyles: Record<string, string>;
};

export default function OrdersTable({ orders, statusStyles }: OrdersTableProps) {
  return (
    <section className="rounded-4xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-slate-950/30 backdrop-blur sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-white">Pedidos recientes</h2>
          <p className="mt-1 text-sm text-slate-400">
            Seguimiento en tiempo real de la actividad comercial y logística.
          </p>
        </div>
        <span className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-cyan-200">
          Hoy
        </span>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/50">
        <div className="hidden grid-cols-[1.35fr_1fr_1fr_0.9fr_0.6fr] gap-4 border-b border-white/10 px-5 py-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400 md:grid">
          <span>Cliente</span>
          <span>Producto</span>
          <span>Zona</span>
          <span>Estado</span>
          <span>Hora</span>
        </div>

        <div className="divide-y divide-white/10">
          {orders.map((order) => (
            <article
              key={`${order.client}-${order.time}`}
              className="grid gap-3 px-5 py-4 md:grid-cols-[1.35fr_1fr_1fr_0.9fr_0.6fr] md:items-center md:gap-4"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 md:hidden">
                  Cliente
                </p>
                <p className="font-semibold text-white">{order.client}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 md:hidden">
                  Producto
                </p>
                <p className="text-sm text-slate-300">{order.product}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 md:hidden">
                  Zona
                </p>
                <p className="text-sm text-slate-300">{order.zone}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 md:hidden">
                  Estado
                </p>
                <span className={["inline-flex rounded-full px-3 py-1 text-xs font-bold", statusStyles[order.status]].join(" ")}>
                  {order.status}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 md:hidden">
                  Hora
                </p>
                <p className="text-sm font-semibold text-cyan-100">{order.time}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}