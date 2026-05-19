import type { Metadata } from "next";

import PublicPageShell from "../../components/public/PublicPageShell";
import OrderRequestForm from "../../components/WhatsAppOrderForm";

export const metadata: Metadata = {
  title: "Pedir hielo",
  description:
    "Activa un pedido urgente de hielo con Nordika Ice. Envía tipo de hielo, cantidad, dirección, fecha y horario por WhatsApp.",
};

const whatsappNumber = "34655166587";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const iceTypes = [
  "Hielo Cubitos",
  "Hielo Pilé",
  "Hielo en Escamas",
  "Hielo Seco",
];

const steps = [
  "Indica el tipo de hielo que necesitas",
  "Especifica la cantidad aproximada",
  "Comparte la dirección de entrega",
  "Confirma horario y observaciones",
];

export default function PedirHieloPage() {
  return (
    <PublicPageShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_50%,#082f49_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mt-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                Pedido urgente de hielo
              </p>
              <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">
                Pide hielo rápido y sin fricción
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                Indica formato, cantidad, dirección y horario. Nuestro equipo responde con una
                propuesta clara y la opción de entrega más rápida disponible.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(
                    "Hola Nordika Ice, quiero pedir hielo.\n\nTipo de hielo:\nCantidad:\nDirección:\nHorario:\nObservaciones:",
                  )}
                  className="rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
                >
                  Pedir por WhatsApp
                </a>
                <a
                  href="tel:+34655166587"
                  className="rounded-2xl border border-white/15 bg-white/10 px-6 py-4 font-black text-white transition hover:bg-white/15"
                >
                  Llamar ahora
                </a>
              </div>
            </div>

            <div className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                <p className="text-sm font-black uppercase tracking-[0.26em] text-cyan-200">
                  Qué necesitamos para activar el pedido
                </p>
                <div className="mt-6 grid gap-3">
                  {steps.map((step, index) => (
                    <div
                      key={step}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400 font-black text-slate-950">
                        0{index + 1}
                      </span>
                      <p className="text-sm font-semibold text-slate-100">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-18 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="rounded-4xl border border-slate-200 bg-slate-50 p-8 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-700">Tipos de hielo</p>
              <h2 className="mt-3 text-3xl font-black">Selecciona el formato adecuado</h2>
              <div className="mt-6 grid gap-3">
                {iceTypes.map((item) => (
                  <div key={item} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-semibold">
                    {item}
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.3)]">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-700">Mensaje recomendado</p>
              <h2 className="mt-3 text-3xl font-black">Copia visual del pedido</h2>
              <div className="mt-6 rounded-3xl bg-slate-950 p-6 text-slate-100">
                <p>Tipo de hielo:</p>
                <p className="mt-3">Cantidad:</p>
                <p className="mt-3">Dirección:</p>
                <p className="mt-3">Horario:</p>
                <p className="mt-3">Observaciones:</p>
              </div>
              <p className="mt-6 text-base leading-7 text-slate-600">
                Un mensaje más completo acelera la confirmación de disponibilidad, ruta y hora estimada.
              </p>
            </article>
          </div>

          <div className="mt-6">
            <OrderRequestForm
              heading="Activa tu pedido urgente"
              description="Completa los datos clave y prepararemos un correo ordenado para acelerar disponibilidad, ruta y horario."
              submitLabel="Enviar pedido por correo"
              defaultClientType="Particular"
              defaultProduct="Hielo Cubitos"
            />
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}