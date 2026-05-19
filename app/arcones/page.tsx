import type { Metadata } from "next";

import PublicPageShell from "../../components/public/PublicPageShell";

export const metadata: Metadata = {
  title: "Arcones",
  description:
    "Consulta disponibilidad de arcones refrigerados para eventos y negocios con entrega, instalación y recogida coordinadas.",
};

const whatsappNumber = "34655166587";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const services = [
  "Disponibilidad según fecha y volumen de operación",
  "Entrega coordinada en el punto de servicio",
  "Instalación básica y preparación para uso",
  "Recogida tras finalizar el evento o la operativa",
  "Uso recomendado para eventos y negocios con picos de consumo",
];

export default function ArconesPage() {
  return (
    <PublicPageShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_50%,#082f49_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="mt-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                Alquiler de arcones
              </p>
              <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">
                Arcones preparados para eventos y negocios exigentes
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                  Consulta disponibilidad y activa un servicio completo con entrega, instalación y recogida para reforzar tu operación con frío adicional.
              </p>
              <a
                href={whatsappLink(
                  "Hola Nordika Ice, quiero alquilar un arcón.\n\nCantidad:\nDirección:\nFecha:\nTipo de uso:\nObservaciones:",
                )}
                className="mt-8 inline-flex rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
              >
                Consultar disponibilidad
              </a>
            </div>

            <div className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                <p className="text-sm font-black uppercase tracking-[0.26em] text-cyan-200">
                  Servicio incluido
                </p>
                <div className="mt-6 grid gap-3">
                  {services.map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-slate-100">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}