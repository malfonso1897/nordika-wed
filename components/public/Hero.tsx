import { serviceHighlights, whatsappNumber } from "../../lib/mock-data";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M5 12h14" strokeLinecap="round" />
      <path d="m13 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path
        d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1 3.6 2 2 0 0 1 3 1.4h3a2 2 0 0 1 2 1.7l.4 2.6a2 2 0 0 1-.6 1.8l-1.9 1.9a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.8-.6l2.6.4A2 2 0 0 1 21 16.4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SnowflakeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-6 w-6">
      <path d="M12 2v20" strokeLinecap="round" />
      <path d="m4.9 6 14.2 12" strokeLinecap="round" />
      <path d="M4.9 18 19.1 6" strokeLinecap="round" />
      <path d="m8 3 4 3 4-3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m8 21 4-3 4 3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m3 8 3 4-3 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m21 8-3 4 3 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden border-b border-white/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_80%_15%,rgba(34,211,238,0.22),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#082f49_100%)]" />
      <div className="absolute inset-x-0 top-0 h-64 bg-linear-to-b from-cyan-300/8 to-transparent" />
      <div className="absolute -right-28 top-24 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            Madrid y alrededores · Operativa rápida para eventos, hostelería y negocio diario
          </div>

          <h1 className="mt-8 text-5xl font-black leading-none tracking-tight text-white sm:text-6xl lg:text-8xl">
            El hielo que nunca falla
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            Suministro rápido para eventos, hostelería y negocios. Coordinamos pedidos, formatos,
            entregas y arcones para que tu operativa no se detenga.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              id="pedido"
              href={whatsappLink(
                "Hola Nordika Ice, quiero pedir hielo.\n\nProducto:\nCantidad:\nDirección:\nFecha:\nObservaciones:",
              )}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-7 py-4 text-center font-black text-slate-950 shadow-2xl shadow-cyan-500/25 transition hover:bg-cyan-300"
            >
              Pedir ahora
              <ArrowIcon />
            </a>
            <a
              href={whatsappLink(
                "Hola Nordika Ice, quiero solicitar presupuesto.\n\nProducto:\nCantidad estimada:\nDirección:\nFecha:\nObservaciones:",
              )}
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-7 py-4 text-center font-black text-white backdrop-blur transition hover:bg-white/15"
            >
              Solicitar presupuesto
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 text-cyan-100">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-white/5">
              <PhoneIcon />
            </div>
            <p className="text-base font-bold sm:text-lg">+34 655 166 587</p>
          </div>
        </div>

        <div className="lg:pl-8">
          <div className="rounded-4xl border border-white/10 bg-white/7 p-5 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/60 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-200">
                    Operación comercial
                  </p>
                  <h2 className="mt-3 text-3xl font-black text-white">Rápido, claro y rentable</h2>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-100">
                  <SnowflakeIcon />
                </div>
              </div>

              <p className="mt-5 text-base leading-7 text-slate-300">
                Una landing diseñada para convertir solicitudes en pedidos y presupuestos con un
                mensaje directo, premium y orientado a acción inmediata.
              </p>

              <div className="mt-8 grid gap-3">
                {serviceHighlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-semibold text-slate-100"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}