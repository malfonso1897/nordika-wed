import type { Metadata } from "next";

import OrderRequestForm from "../../components/WhatsAppOrderForm";
import PublicPageShell from "../../components/public/PublicPageShell";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con Nordika Ice por WhatsApp, teléfono o email para pedidos de hielo, presupuestos, eventos y consultas comerciales.",
};

const whatsappNumber = "34655166587";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const contactInfo = [
  { label: "Teléfono", value: "+34 655 166 587", href: "tel:+34655166587" },
  {
    label: "WhatsApp",
    value: "Abrir atención directa para pedidos y presupuestos",
    href: whatsappLink("Hola Nordika Ice, quiero contactar con vuestro equipo comercial."),
  },
  { label: "Email", value: "info@nordikaice.es", href: "mailto:info@nordikaice.es" },
  { label: "Zona de servicio", value: "Madrid y alrededores con operativa planificada" },
];

export default function ContactoPage() {
  return (
    <PublicPageShell>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_24%),radial-gradient(circle_at_80%_15%,rgba(34,211,238,0.22),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#082f49_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="mt-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
                Contacto Nordika Ice
              </p>
              <h1 className="mt-6 text-5xl font-black tracking-tight sm:text-6xl">Hablemos de tu operativa</h1>
              <p className="mt-5 text-lg leading-8 text-slate-200">
                Si necesitas hielo, arcones o una propuesta comercial, aquí tienes los canales directos para activar la conversación.
              </p>
              <div className="mt-8 grid gap-3">
                {contactInfo.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-200">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-2 inline-flex text-sm text-slate-200 underline decoration-white/20 underline-offset-4 transition hover:text-cyan-200 hover:decoration-cyan-200"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm text-slate-200">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappLink(
                    "Hola Nordika Ice, quiero contactar con vuestro equipo.\n\nProducto o servicio:\nCantidad:\nDirección:\nFecha:\nObservaciones:",
                  )}
                  className="inline-flex rounded-2xl bg-cyan-400 px-6 py-4 font-black text-slate-950 transition hover:bg-cyan-300"
                >
                  Hablar por WhatsApp
                </a>
                <a
                  href="mailto:info@nordikaice.es"
                  className="inline-flex rounded-2xl border border-white/15 bg-white/10 px-6 py-4 font-black text-white transition hover:bg-white/15"
                >
                  Enviar correo
                </a>
              </div>
            </div>

            <OrderRequestForm
              heading="Cuéntanos qué necesitas"
              description="Completa tu solicitud y prepararemos un correo claro para pedidos, eventos, presupuestos o consultas comerciales."
              submitLabel="Enviar solicitud de contacto"
              defaultClientType="Particular"
              defaultProduct="Hielo Cubitos"
            />
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}