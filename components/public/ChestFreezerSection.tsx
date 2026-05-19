import { chestFreezerFeatures, whatsappNumber } from "../../lib/mock-data";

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

export default function ChestFreezerSection() {
  return (
    <section id="arcones" className="bg-slate-950 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-4xl border border-cyan-300/20 bg-linear-to-r from-slate-900 via-slate-900 to-cyan-950 shadow-2xl shadow-slate-950/30 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="p-8 sm:p-10 lg:p-14">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-300">
            Alquiler de arcones
          </p>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            Más capacidad, más tranquilidad
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Arcones refrigeradores para eventos y negocios que necesitan mantener producto listo,
            bien conservado y accesible durante toda la operación. Entrega, retirada y coordinación
            incluidas según disponibilidad.
          </p>
          <a
            href={whatsappLink(
              "Hola Nordika Ice, quiero consultar disponibilidad de arcones.\n\nProducto:\nCantidad:\nDirección:\nFecha:\nObservaciones:",
            )}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-7 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
          >
            Consultar disponibilidad
            <ArrowIcon />
          </a>
        </div>

        <div className="relative min-h-85 p-8 sm:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,0.25),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0))]" />
          <div className="relative flex h-full min-h-65 items-center justify-center rounded-[1.75rem] border border-white/10 bg-white/8 p-8 backdrop-blur">
            <div className="w-full max-w-sm rounded-[1.75rem] border border-cyan-300/20 bg-slate-950/70 p-8 shadow-2xl shadow-slate-950/30">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-200">
                    Capacidad operativa
                  </p>
                  <p className="mt-3 text-3xl font-black text-white">Arcones preparados</p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-100">
                  <SnowflakeIcon />
                </div>
              </div>
              <div className="mt-8 grid gap-3 text-sm text-slate-200">
                {chestFreezerFeatures.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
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