import type { Metadata } from "next";
import Link from "next/link";

import BrandLogo from "../../components/shared/BrandLogo";

export const metadata: Metadata = {
  title: "Panel Admin",
  description:
    "Panel interno de Nordika Ice para seguimiento de pedidos, clientes, arcones, rutas y actividad comercial.",
};

const sidebarItems = [
  { label: "Resumen", href: "#resumen" },
  { label: "Pedidos", href: "#pedidos" },
  { label: "Clientes", href: "#actividad" },
  { label: "Eventos", href: "/eventos" },
  { label: "Arcones", href: "#arcones" },
  { label: "Productos", href: "/productos" },
  { label: "Rutas", href: "#rutas" },
  { label: "Mensajes", href: "/contacto" },
  { label: "Ajustes", href: "/contacto" },
] as const;

const kpis = [
  {
    label: "Pedidos de hoy",
    value: "28",
    detail: "+6 respecto a ayer",
    accent: "from-cyan-400 to-sky-500",
  },
  {
    label: "Entregas en reparto",
    value: "14",
    detail: "5 rutas activas",
    accent: "from-sky-500 to-blue-600",
  },
  {
    label: "Clientes habituales",
    value: "136",
    detail: "Base estable este mes",
    accent: "from-blue-600 to-indigo-700",
  },
  {
    label: "Presupuestos pendientes",
    value: "17",
    detail: "9 con seguimiento hoy",
    accent: "from-slate-700 to-slate-900",
  },
] as const;

const orders = [
  {
    client: "Hotel Brisa",
    product: "Hielo Cubitos",
    zone: "Centro",
    status: "Confirmado",
    time: "09:15",
  },
  {
    client: "Evento Aura",
    product: "Hielo Pilé",
    zone: "Norte",
    status: "En reparto",
    time: "10:00",
  },
  {
    client: "Marina Club",
    product: "Hielo en Escamas",
    zone: "Puerto",
    status: "Pendiente",
    time: "11:30",
  },
  {
    client: "Rest. Olas",
    product: "Hielo Cubitos",
    zone: "Oeste",
    status: "Entregado",
    time: "08:40",
  },
  {
    client: "Catering Nexo",
    product: "Hielo Seco",
    zone: "Sur",
    status: "Confirmado",
    time: "12:10",
  },
] as const;

const statusStyles: Record<(typeof orders)[number]["status"], string> = {
  Confirmado: "bg-sky-50 text-sky-700 ring-sky-200",
  "En reparto": "bg-cyan-50 text-cyan-700 ring-cyan-200",
  Pendiente: "bg-amber-50 text-amber-700 ring-amber-200",
  Entregado: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

const commercialActivity = [
  { label: "Nuevas consultas", value: "22" },
  { label: "Solicitudes por correo", value: "35" },
  { label: "Eventos de esta semana", value: "9" },
] as const;

const weeklyOrders = [42, 58, 37, 64, 71, 55, 48] as const;

const freezerStats = [
  { label: "Disponibles", value: "42", tone: "bg-sky-50 text-sky-700" },
  { label: "Reservados", value: "14", tone: "bg-cyan-50 text-cyan-700" },
  { label: "En revisión", value: "4", tone: "bg-slate-100 text-slate-700" },
] as const;

const routes = [
  { label: "Ruta Centro", progress: 4, total: 6 },
  { label: "Ruta Norte", progress: 2, total: 5 },
  { label: "Ruta Oeste", progress: 3, total: 4 },
] as const;

const quickActions = [
  { label: "Nuevo pedido", href: "/pedir-hielo" },
  { label: "Nuevo presupuesto", href: "/contacto" },
  { label: "Registrar cliente", href: "/hosteleria" },
  { label: "Asignar reparto", href: "#rutas" },
] as const;

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full bg-[linear-gradient(180deg,#08182d_0%,#0c2140_100%)] px-6 py-6 text-white lg:min-h-screen lg:w-72.5 lg:px-5 lg:py-7">
          <BrandLogo theme="dark" subtitle="Panel operativo" />

          <nav className="mt-10 grid gap-2">
            {sidebarItems.map((item) => {
              const isActive = item.label === "Resumen";

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition ${
                    isActive
                      ? "bg-sky-600 text-white shadow-[0_18px_35px_rgba(14,116,217,0.28)]"
                      : "text-slate-300 hover:bg-white/6 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold ${
                      isActive ? "bg-white/18 text-white" : "bg-white/8 text-cyan-200"
                    }`}
                  >
                    {item.label.slice(0, 2).toUpperCase()}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">
              Ayuda directa
            </p>
            <h2 className="mt-3 text-xl font-black text-white">Soporte por WhatsApp</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Contacta con coordinación para incidencias de pedidos, rutas o stock.
            </p>
            <a
              href="https://wa.me/34655166587?text=Hola%20Nordika%20Ice%2C%20necesito%20ayuda%20desde%20el%20panel%20admin"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white"
            >
              Abrir WhatsApp
            </a>
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/4 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Estado general</p>
            <p className="mt-2">Operativa estable y reparto activo en todas las zonas.</p>
          </div>
        </aside>

        <section className="flex-1 bg-[#f8fafc]">
          <div className="mx-auto max-w-7xl px-5 py-5 sm:px-6 lg:px-8 lg:py-6">
            <div className="rounded-3xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full max-w-xl">
                  <input
                    type="search"
                    placeholder="Buscar pedidos, clientes o rutas"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pl-11 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:bg-white"
                  />
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path d="M14.5 14.5 18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </span>
                </div>

                <div className="flex items-center gap-3 self-end lg:self-auto">
                  <Link
                    href="/salir"
                    className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
                  >
                    Cerrar sesión
                  </Link>
                  <Link
                    href="/contacto"
                    className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-sm font-bold text-slate-600 transition hover:border-sky-300 hover:text-sky-700"
                    aria-label="Abrir contacto comercial"
                  >
                    3
                  </Link>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0f2747_0%,#1f6aa5_100%)] text-sm font-black text-white">
                      AD
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Administrador</p>
                      <p className="text-xs text-slate-500">Nordika Ice</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="resumen" className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">
                  Panel interno
                </p>
                <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] text-slate-950 lg:text-5xl">
                  Panel de control
                </h1>
                <p className="mt-3 text-base leading-7 text-slate-600 lg:text-lg">
                  Gestión diaria de pedidos, clientes, entregas y arcones.
                </p>
              </div>

              <div className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm">
                Actualizado hoy
              </div>
            </div>

            <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {kpis.map((kpi) => (
                <article
                  key={kpi.label}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className={`h-1.5 w-20 rounded-full bg-linear-to-r ${kpi.accent}`} />
                  <p className="mt-5 text-sm font-medium text-slate-500">{kpi.label}</p>
                  <p className="mt-3 text-4xl font-black tracking-[-0.04em] text-slate-950">
                    {kpi.value}
                  </p>
                  <p className="mt-3 text-sm text-slate-500">{kpi.detail}</p>
                </article>
              ))}
            </section>

            <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <section id="pedidos" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black tracking-[-0.03em] text-slate-950">
                      Pedidos recientes
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                      Seguimiento de operaciones activas y entregas del día.
                    </p>
                  </div>
                  <Link
                    href="/pedir-hielo"
                    className="text-sm font-semibold text-sky-700 transition hover:text-slate-950"
                  >
                    Ver flujo externo
                  </Link>
                </div>

                <div className="mt-6 overflow-x-auto">
                  <table className="min-w-full border-separate border-spacing-y-3 text-left">
                    <thead>
                      <tr className="text-xs uppercase tracking-[0.24em] text-slate-400">
                        <th className="pb-2 pr-4 font-semibold">Cliente</th>
                        <th className="pb-2 pr-4 font-semibold">Producto</th>
                        <th className="pb-2 pr-4 font-semibold">Zona</th>
                        <th className="pb-2 pr-4 font-semibold">Estado</th>
                        <th className="pb-2 font-semibold">Hora</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={`${order.client}-${order.time}`} className="rounded-2xl bg-slate-50 text-sm text-slate-700">
                          <td className="rounded-l-2xl px-4 py-4 font-semibold text-slate-900">
                            {order.client}
                          </td>
                          <td className="px-4 py-4">{order.product}</td>
                          <td className="px-4 py-4">{order.zone}</td>
                          <td className="px-4 py-4">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusStyles[order.status]}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="rounded-r-2xl px-4 py-4 font-medium text-slate-500">
                            {order.time}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <div className="grid gap-6">
                <section id="actividad" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-black tracking-[-0.03em] text-slate-950">
                    Actividad comercial
                  </h2>
                  <div className="mt-5 grid gap-3">
                    {commercialActivity.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
                      >
                        <span className="text-sm font-medium text-slate-600">{item.label}</span>
                        <span className="text-2xl font-black text-slate-950">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="text-xl font-black tracking-[-0.03em] text-slate-950">
                      Pedidos de la semana
                    </h2>
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                      Ultimos 7 dias
                    </span>
                  </div>
                  <div className="mt-6 flex h-52 items-end justify-between gap-3 rounded-[1.75rem] bg-[linear-gradient(180deg,#f8fbff_0%,#f1f5f9_100%)] p-5">
                    {weeklyOrders.map((value, index) => (
                      <div key={value + index} className="flex flex-1 flex-col items-center justify-end gap-3">
                        <div
                          className="w-full rounded-t-2xl bg-[linear-gradient(180deg,#38bdf8_0%,#1d4ed8_100%)] shadow-[0_10px_25px_rgba(29,78,216,0.18)]"
                          style={{ height: `${value}%` }}
                        />
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                          {"LMMJVSD"[index]}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr_0.9fr]">
              <section id="arcones" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black tracking-[-0.03em] text-slate-950">Arcones</h2>
                <div className="mt-5 grid gap-3">
                  {freezerStats.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
                    >
                      <span className="text-sm font-medium text-slate-600">{item.label}</span>
                      <span className={`rounded-full px-3 py-1 text-sm font-semibold ${item.tone}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section id="rutas" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black tracking-[-0.03em] text-slate-950">Rutas de hoy</h2>
                <div className="mt-5 grid gap-4">
                  {routes.map((route) => {
                    const width = `${(route.progress / route.total) * 100}%`;

                    return (
                      <div key={route.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                          <span>{route.label}</span>
                          <span>
                            {route.progress}/{route.total}
                          </span>
                        </div>
                        <div className="mt-3 h-3 rounded-full bg-slate-200">
                          <div
                            className="h-3 rounded-full bg-[linear-gradient(90deg,#22d3ee_0%,#2563eb_100%)]"
                            style={{ width }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-black tracking-[-0.03em] text-slate-950">
                  Acciones rápidas
                </h2>
                <div className="mt-5 grid gap-3">
                  {quickActions.map((action) => (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-left text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:bg-white hover:text-sky-700"
                    >
                      <span>{action.label}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-50 text-xs font-bold text-sky-700">
                        Ver
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}