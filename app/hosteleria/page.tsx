import type { Metadata } from "next";

import PublicPageShell from "../../components/public/PublicPageShell";
import OrderRequestForm from "../../components/WhatsAppOrderForm";

export const metadata: Metadata = {
  title: "Hostelería",
  description:
    "Suministro recurrente de hielo para bares, restaurantes, hoteles y negocios con tarifa profesional y atención directa.",
};

const whatsappNumber = "34655166587";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const pillars = [
  {
    title: "Pedidos programados",
    text: "Organiza entregas por días, franjas y picos de consumo para no depender de la improvisación.",
  },
  {
    title: "Tarifa profesional",
    text: "Condiciones comerciales pensadas para clientes con recurrencia y necesidades operativas constantes.",
  },
  {
    title: "Atención directa",
    text: "Canal rápido por WhatsApp para ajustes, incidencias, refuerzos y seguimiento de entregas.",
  },
  {
    title: "Alta como cliente recurrente",
    text: "Activa una relación comercial estable para bares, restaurantes, hoteles y negocios con consumo continuado.",
  },
];

export default function HosteleriaPage() {
  return (
    <PublicPageShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_50%,#082f49_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="mt-6 max-w-3xl">
            <p className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              Bares, restaurantes, hoteles y negocios
            </p>
            <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">
              Suministro recurrente para hostelería sin puntos ciegos
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-200">
              Mantén el servicio estable con una operativa clara: pedidos programados, tarifa profesional, respuesta directa y alta como cliente recurrente.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink(
                  "Hola Nordika Ice, quiero alta como cliente recurrente.\n\nTipo de negocio:\nConsumo estimado:\nDirección:\nFrecuencia de pedido:\nObservaciones:",
                )}
                className="rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
              >
                Alta como cliente recurrente
              </a>
              <a
                href={whatsappLink(
                  "Hola Nordika Ice, quiero información sobre tarifa profesional.\n\nTipo de negocio:\nConsumo estimado:\nDirección:\nFrecuencia de pedido:\nObservaciones:",
                )}
                className="rounded-2xl border border-white/15 bg-white/10 px-6 py-4 font-black text-white transition hover:bg-white/15"
              >
                Solicitar tarifa profesional
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-18 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="rounded-4xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.3)]">
                <div className="h-2 w-14 rounded-full bg-linear-to-r from-cyan-400 to-sky-300" />
                <h2 className="mt-6 text-2xl font-black">{pillar.title}</h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">{pillar.text}</p>
              </article>
            ))}
          </div>

          <OrderRequestForm
            heading="Activa tu alta comercial"
            description="Comparte tipo de negocio, volumen estimado y dirección operativa para iniciar la relación comercial con un mensaje claro."
            submitLabel="Enviar solicitud comercial"
            defaultClientType="Negocio"
            defaultProduct="Hielo Cubitos"
            defaultObservations="Interesado en pedidos programados y condiciones para cliente recurrente."
          />
        </div>
      </section>
    </PublicPageShell>
  );
}