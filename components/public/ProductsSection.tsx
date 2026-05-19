import { publicProducts } from "../../lib/mock-data";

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

export default function ProductsSection() {
  return (
    <section id="productos" className="bg-white px-4 py-20 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-700">Productos</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Formatos diseñados para consumo profesional
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">
            Una gama preparada para adaptarse a servicio de barra, conservación, logística y
            eventos con distintos requerimientos de frío.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {publicProducts.map((product) => (
            <article
              key={product.name}
              className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.3)]"
            >
              <div
                className="relative h-44 overflow-hidden bg-slate-950 bg-cover bg-center"
                style={{ backgroundImage: `url('${product.image}')` }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,23,44,0.1)_0%,rgba(6,23,44,0.42)_100%)]" />
                <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-cyan-100">
                  {product.badge}
                </div>
                <div className="absolute bottom-5 left-6 flex h-14 w-14 items-center justify-center rounded-3xl border border-cyan-300/35 bg-slate-950/60 text-cyan-100 backdrop-blur-sm">
                  <SnowflakeIcon />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-black">{product.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{product.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}