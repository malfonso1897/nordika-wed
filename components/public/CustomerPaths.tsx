import { customerSegments } from "../../lib/mock-data";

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

export default function CustomerPaths() {
  return (
    <>
      <section className="bg-slate-50 px-4 py-16 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-700">
              Soluciones por necesidad
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Una respuesta para cada tipo de cliente</h2>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {customerSegments.map((segment) => (
              <article
                key={segment.title}
                className="group relative overflow-hidden rounded-4xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.45)]"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${segment.accent}`} />
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-slate-950 text-cyan-200 shadow-lg shadow-slate-950/20">
                  <SnowflakeIcon />
                </div>
                <h3 className="mt-6 text-2xl font-black text-slate-950">{segment.title}</h3>
                <p className="mt-4 text-base leading-7 text-slate-600">{segment.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="eventos" className="border-y border-white/10 bg-slate-950 px-4 py-18 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <article className="rounded-4xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-200">Eventos</p>
            <h2 className="mt-3 text-4xl font-black">Planificación sin margen de error</h2>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Coordinamos volumen, horarios y puntos de entrega para bodas, catering, rodajes,
              festivales y activaciones de marca donde el hielo no puede fallar.
            </p>
          </article>

          <article id="hosteleria" className="rounded-4xl border border-cyan-300/15 bg-cyan-400/10 p-8 backdrop-blur">
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-200">Hostelería</p>
            <h2 className="mt-3 text-4xl font-black">Reposición estable para servicio continuo</h2>
            <p className="mt-4 text-lg leading-8 text-slate-100">
              Trabajamos con restaurantes, bares, hoteles y cocinas de producción que necesitan
              calidad regular, reposición rápida y contacto directo para resolver incidencias.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}