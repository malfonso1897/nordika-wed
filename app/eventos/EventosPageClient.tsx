"use client";

import { useState } from "react";

import OrderRequestForm from "../../components/WhatsAppOrderForm";
import PublicPageShell from "../../components/public/PublicPageShell";

const whatsappNumber = "34655166587";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const freezerBenefits = [
  "Arcones para mantener el hielo listo durante todo el servicio",
  "Planificación de entregas según montaje y horario del evento",
  "Soporte para bodas, caterings, fiestas privadas y eventos corporativos",
];

export default function EventosPageClient() {
  const [people, setPeople] = useState(120);
  const estimatedKg = Math.max(40, Math.round(people * 1.1));
  const recommendedFreezers = people > 220 ? 3 : people > 120 ? 2 : 1;

  return (
    <PublicPageShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_80%_15%,rgba(34,211,238,0.22),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#082f49_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="mt-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                Bodas, fiestas, caterings y eventos
              </p>
              <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">
                Hielo y arcones para eventos impecables
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                Coordinamos cantidad, fecha, ubicación y apoyo con arcones para que el servicio mantenga ritmo, temperatura y tranquilidad operativa.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(
                    `Hola Nordika Ice, quiero presupuesto para un evento.\n\nFecha:\nNúmero de personas: ${people}\nUbicación:\nCantidad aproximada de hielo: ${estimatedKg} kg\n¿Necesito arcones?: Sí, ${recommendedFreezers}\nObservaciones:`,
                  )}
                  className="rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
                >
                  Solicitar presupuesto
                </a>
                <a
                  href="#calculadora"
                  className="rounded-2xl border border-white/15 bg-white/10 px-6 py-4 font-black text-white transition hover:bg-white/15"
                >
                  Ver calculadora
                </a>
              </div>
            </div>

            <div id="calculadora" className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur">
              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
                <p className="text-sm font-black uppercase tracking-[0.26em] text-cyan-200">
                  Calculadora visual simple
                </p>
                <h2 className="mt-3 text-3xl font-black">Estimación aproximada</h2>
                <label className="mt-6 block text-sm font-semibold text-slate-200">
                  Número de personas: <span className="text-cyan-200">{people}</span>
                </label>
                <input
                  type="range"
                  min="40"
                  max="400"
                  step="10"
                  value={people}
                  onChange={(event) => setPeople(Number(event.target.value))}
                  className="mt-4 w-full accent-cyan-300"
                />
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-4">
                    <p className="text-sm text-slate-300">Cantidad aproximada</p>
                    <p className="mt-2 text-3xl font-black text-white">{estimatedKg} kg</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-slate-300">Arcones sugeridos</p>
                    <p className="mt-2 text-3xl font-black text-white">{recommendedFreezers}</p>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                  Fecha, asistentes y ubicación permiten definir mejor la ruta, el volumen y la reserva de arcones.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-18 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <article className="rounded-4xl border border-slate-200 bg-slate-50 p-8">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-700">Qué coordinamos</p>
            <div className="mt-6 grid gap-3">
              {[
                "Fecha del evento",
                "Número de personas",
                "Ubicación de montaje o servicio",
                "Necesidad de arcones refrigerados",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-semibold">
                  {item}
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-4xl border border-slate-200 bg-white p-8">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-700">Arcones</p>
            <h2 className="mt-3 text-3xl font-black">Frío estable durante todo el evento</h2>
            <div className="mt-6 grid gap-3">
              {freezerBenefits.map((item) => (
                <div key={item} className="rounded-2xl bg-slate-950 px-4 py-4 text-sm font-semibold text-slate-100">
                  {item}
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mx-auto mt-6 max-w-7xl">
          <OrderRequestForm
            heading="Solicita tu presupuesto para eventos"
            description="Completa fecha, ubicación y necesidades de hielo o arcones para preparar un correo claro y accionable."
            submitLabel="Enviar solicitud del evento"
            defaultClientType="Evento"
            defaultProduct="Arcón"
            defaultObservations={`Evento para aproximadamente ${people} personas. Estimación inicial: ${estimatedKg} kg de hielo y ${recommendedFreezers} arcón(es).`}
          />
        </div>
      </section>
    </PublicPageShell>
  );
}
