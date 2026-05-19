import type { Metadata } from "next";

import PublicPageShell from "../../components/public/PublicPageShell";
import { publicProducts, whatsappNumber } from "../../lib/mock-data";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Descubre los formatos de hielo de Nordika Ice: cubitos, pilé, escamas y hielo seco para eventos, hostelería y negocio diario.",
};

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function ProductosPage() {
  return (
    <PublicPageShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_80%_15%,rgba(34,211,238,0.22),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#082f49_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="mt-6 max-w-3xl">
            <p className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              Catálogo comercial
            </p>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">
              Productos de hielo para cada necesidad operativa
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-200">
              Selecciona el formato adecuado y confirma disponibilidad, cantidades y fecha de servicio con el equipo de Nordika Ice.
            </p>
            <a
              href={whatsappLink(
                "Hola Nordika Ice, quiero información sobre vuestros productos.\n\nProducto:\nCantidad:\nDirección:\nFecha:\nObservaciones:",
              )}
              className="mt-8 inline-flex rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {publicProducts.map((product) => (
            <article key={product.name} className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.3)]">
              <div
                className="relative h-44 overflow-hidden bg-slate-950 bg-cover bg-center"
                style={{ backgroundImage: `url('${product.image}')` }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,23,44,0.1)_0%,rgba(6,23,44,0.42)_100%)]" />
                <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-cyan-100">
                  {product.badge}
                </div>
                <div className="absolute inset-x-6 bottom-6 rounded-3xl border border-white/40 bg-slate-950/38 px-4 py-3 text-sm font-black uppercase tracking-[0.24em] text-white backdrop-blur-sm">
                  {product.name}
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-2xl font-black">{product.name}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{product.text}</p>
                <a
                  href={whatsappLink(
                    `Hola Nordika Ice, quiero pedir información sobre ${product.name}.\n\nProducto: ${product.name}\nCantidad:\nDirección:\nFecha:\nObservaciones:`,
                  )}
                  className="mt-6 inline-flex rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-950 transition hover:bg-slate-100"
                >
                  Solicitar este producto
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PublicPageShell>
  );
}