import { footerColumns, publicBenefits, whatsappNumber } from "../../lib/mock-data";
import BrandLogo from "../shared/BrandLogo";

type FooterProps = {
  showBenefits?: boolean;
};

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function Footer({ showBenefits = true }: FooterProps) {
  return (
    <>
      {showBenefits ? (
        <section className="bg-slate-50 px-4 py-18 text-slate-950 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-700">Beneficios</p>
              <h2 className="mt-3 text-4xl font-black tracking-tight">Una propuesta clara para vender mejor</h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {publicBenefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-4xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.3)]"
                >
                  <div className="h-2 w-14 rounded-full bg-linear-to-r from-cyan-400 to-sky-300" />
                  <h3 className="mt-6 text-2xl font-black">{benefit.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{benefit.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="contacto" className="border-t border-white/10 bg-slate-950 px-4 py-18 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-4xl border border-white/10 bg-white/5 p-8 backdrop-blur sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-200">Contacto</p>
              <h2 className="mt-3 text-4xl font-black">Activa tu pedido o presupuesto en minutos</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                Envíanos por WhatsApp el producto, la cantidad, la dirección, la fecha y cualquier
                observación relevante. Responderemos con la propuesta más rápida posible.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:w-lg">
              <a
                href="/pedir-hielo"
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-6 py-4 text-center font-black text-slate-950 transition hover:bg-cyan-300"
              >
                Pedir ahora
              </a>
              <a
                href="/contacto"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-4 text-center font-black text-white transition hover:bg-white/15"
              >
                Solicitar presupuesto
              </a>
              <a
                href={whatsappLink(
                  "Hola Nordika Ice, quiero recibir información comercial.\n\nProducto:\nCantidad:\nDirección:\nFecha:\nObservaciones:",
                )}
                className="inline-flex items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 px-6 py-4 text-center font-black text-cyan-100 transition hover:bg-cyan-400/20"
              >
                Hablar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 border-t border-white/10 pt-10 md:grid-cols-4">
          <div>
            <BrandLogo theme="dark" size="compact" />
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Suministro premium de hielo para eventos, hostelería y negocios con atención directa.
            </p>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-200">Contacto</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              <p>
                <a href="tel:+34655166587" className="transition hover:text-cyan-200">
                  +34 655 166 587
                </a>
              </p>
              <p>
                <a href="mailto:info@nordikaice.es" className="transition hover:text-cyan-200">
                  info@nordikaice.es
                </a>
              </p>
              <p>Atención comercial por WhatsApp</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-200">Servicios</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              {footerColumns.servicios.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan-200">
              Zona de servicio
            </p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              {footerColumns.zona.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
            <p className="mt-6 text-sm font-black uppercase tracking-[0.24em] text-cyan-200">Legal básico</p>
            <div className="mt-4 space-y-2 text-sm text-slate-300">
              {footerColumns.legal.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}