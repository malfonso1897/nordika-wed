import type { Metadata } from "next";
import Link from "next/link";

import BrandLogo from "../components/shared/BrandLogo";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Proveedor confiable de hielo de alta calidad para eventos, restaurantes y negocios. Pide fácil por WhatsApp y recibe una solución rápida, segura y profesional.",
};

const floatingCards = [
  {
    title: "Necesito hielo hoy",
    description:
      "Pide hielo de forma rápida para bebidas, reuniones, celebraciones o cualquier imprevisto.",
    href: "/pedir-hielo",
    accent: "from-cyan-400 to-sky-500",
  },
  {
    title: "Tengo un evento",
    description:
      "Bodas, fiestas, celebraciones al aire libre, eventos corporativos y caterings con bebidas siempre frías.",
    href: "/eventos",
    accent: "from-sky-500 to-blue-600",
  },
  {
    title: "Soy un negocio",
    description:
      "Soluciones de hielo para restaurantes, bares, hoteles, coctelería, alimentación y hostelería.",
    href: "/hosteleria",
    accent: "from-slate-700 to-slate-900",
  },
] as const;

const heroImage =
  "linear-gradient(180deg, rgba(3,23,46,0.05) 0%, rgba(3,23,46,0.38) 100%), url('https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1400&q=80')";

const products = [
  {
    title: "Hielo Cubitos",
    description:
      "Hielo en cubitos de alta calidad, fabricado con agua purificada y listo para servir. Perfecto para bebidas, cócteles, catering y todo tipo de eventos.",
    image: "/images/nordika/hielo-cubitos.jpeg",
    badge: "01",
    href: "/productos",
    whatsappMessage:
      "Hola Nordika Ice, quiero pedir Hielo Cubitos.\n\nCantidad:\nDirección:\nFecha:\nObservaciones:",
    icon: "cube",
  },
  {
    title: "Hielo Pilé",
    description:
      "Hielo picado finamente, ideal para cócteles, granizados y bebidas tropicales. Perfecto para bares, coctelería profesional, eventos y celebraciones.",
    image: "/images/nordika/hielo-pile.jpeg",
    badge: "02",
    href: "/productos",
    whatsappMessage:
      "Hola Nordika Ice, quiero pedir Hielo Pilé.\n\nCantidad:\nDirección:\nFecha:\nObservaciones:",
    icon: "pile",
  },
  {
    title: "Hielo en Escamas",
    description:
      "Hielo en escamas de textura fina y suave, ideal para conservar y presentar productos frescos. Perfecto para pescaderías, buffets de mariscos, sushi y alimentación.",
    image: "/images/nordika/hielo-escamas.jpeg",
    badge: "03",
    href: "/productos",
    whatsappMessage:
      "Hola Nordika Ice, quiero pedir Hielo en Escamas.\n\nCantidad:\nDirección:\nFecha:\nObservaciones:",
    icon: "flakes",
  },
  {
    title: "Hielo Seco",
    description:
      "Hielo seco de grado alimentario para efectos visuales, conservación, transporte de productos sensibles, coctelería molecular y usos especiales.",
    image: "/images/nordika/hielo-seco.jpeg",
    badge: "04",
    href: "/productos",
    whatsappMessage:
      "Hola Nordika Ice, quiero pedir Hielo Seco.\n\nCantidad:\nDirección:\nFecha:\nObservaciones:",
    icon: "dry",
  },
] as const;

const benefits = [
  {
    value: "01",
    title: "Hielo de alta calidad",
    text: "Fabricación cuidada y presentación lista para servicio en eventos, barras y negocios que no pueden fallar.",
  },
  {
    value: "02",
    title: "Atención directa",
    text: "Respuesta rápida por WhatsApp para resolver pedidos, dudas operativas y necesidades especiales sin rodeos.",
  },
  {
    value: "03",
    title: "Entrega fiable",
    text: "Coordinación clara para que el hielo llegue en condiciones óptimas y en el momento en que realmente hace falta.",
  },
  {
    value: "04",
    title: "Cobertura flexible",
    text: "Soluciones para celebraciones, hostelería, coctelería, alimentación y operativas con alquiler de arcones.",
    href: "/arcones",
    cta: "Ver alquiler de arcones",
  },
] as const;

const footerLinks = [
  { label: "Pedir hielo", href: "/pedir-hielo" },
  { label: "Eventos", href: "/eventos" },
  { label: "Hostelería", href: "/hosteleria" },
  { label: "Productos", href: "/productos" },
  { label: "Arcones", href: "/arcones" },
  { label: "Contacto", href: "/contacto" },
] as const;

function ProductIcon({ type }: { type: (typeof products)[number]["icon"] }) {
  if (type === "cube") {
    return (
      <div className="relative h-7 w-7">
        <div className="absolute inset-x-1 top-0 h-3 rounded-sm border border-sky-400/70 bg-sky-100/70" />
        <div className="absolute left-0 top-2.5 h-4 w-3.5 rounded-sm border border-sky-500/70 bg-sky-200/70" />
        <div className="absolute right-0 top-2.5 h-4 w-3.5 rounded-sm border border-sky-300/70 bg-white/85" />
      </div>
    );
  }

  if (type === "pile") {
    return (
      <div className="grid h-7 w-7 grid-cols-3 gap-1">
        {Array.from({ length: 9 }).map((_, index) => (
          <span key={index} className="rounded-full bg-sky-400/85" />
        ))}
      </div>
    );
  }

  if (type === "flakes") {
    return (
      <div className="relative h-7 w-7">
        {[
          "left-1/2 top-0 -translate-x-1/2",
          "left-1/2 bottom-0 -translate-x-1/2",
          "left-0 top-1/2 -translate-y-1/2",
          "right-0 top-1/2 -translate-y-1/2",
          "left-[16%] top-[16%]",
          "right-[16%] top-[16%]",
        ].map((position) => (
          <span
            key={position}
            className={`absolute h-2.5 w-2.5 rounded-full bg-sky-400/85 ${position}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative h-7 w-7">
      <div className="absolute inset-x-1 bottom-0 h-4 rounded-sm bg-sky-500/90" />
      <div className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-sky-400/80" />
      <div className="absolute left-[30%] top-1 h-2 w-px rotate-[-28deg] bg-sky-400/75" />
      <div className="absolute right-[30%] top-1 h-2 w-px rotate-28 bg-sky-400/75" />
      <div className="absolute left-[22%] top-0 text-[10px] font-bold text-sky-400">+</div>
      <div className="absolute right-[20%] top-0 text-[10px] font-bold text-sky-400">+</div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#eff8ff_0%,#f8fbff_46%,#e8f4ff_100%)] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-sky-100/80 bg-white/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
            <Link href="/eventos" className="transition hover:text-sky-700">
              Eventos
            </Link>
            <Link href="/hosteleria" className="transition hover:text-sky-700">
              Hostelería
            </Link>
            <Link href="/productos" className="transition hover:text-sky-700">
              Productos
            </Link>
            <Link href="/arcones" className="transition hover:text-sky-700">
              Arcones
            </Link>
            <Link href="/contacto" className="transition hover:text-sky-700">
              Contacto
            </Link>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="https://wa.me/34655166587?text=Hola%20Nordika%20Ice%2C%20quiero%20hacer%20un%20pedido"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
            >
              WhatsApp
            </a>
            <Link
              href="/ingresar"
              className="rounded-full bg-[#0a2c73] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(10,44,115,0.24)] transition hover:bg-[#123a8f]"
            >
              Ingresar
            </Link>
          </div>
        </div>

        <div className="border-t border-sky-100/80 px-6 py-3 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3">
            <nav className="scrollbar-none flex gap-2 overflow-x-auto pb-1 text-sm font-medium text-slate-600 [&::-webkit-scrollbar]:hidden">
              <Link
                href="/eventos"
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-sky-300 hover:text-sky-700"
              >
                Eventos
              </Link>
              <Link
                href="/hosteleria"
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-sky-300 hover:text-sky-700"
              >
                Hostelería
              </Link>
              <Link
                href="/productos"
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-sky-300 hover:text-sky-700"
              >
                Productos
              </Link>
              <Link
                href="/arcones"
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-sky-300 hover:text-sky-700"
              >
                Arcones
              </Link>
              <Link
                href="/contacto"
                className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 transition hover:border-sky-300 hover:text-sky-700"
              >
                Contacto
              </Link>
            </nav>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="https://wa.me/34655166587?text=Hola%20Nordika%20Ice%2C%20quiero%20hacer%20un%20pedido"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
              >
                WhatsApp
              </a>
              <Link
                href="/ingresar"
                className="inline-flex items-center justify-center rounded-full bg-[#0a2c73] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(10,44,115,0.24)] transition hover:bg-[#123a8f]"
              >
                Ingresar
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="px-6 pb-30 pt-8 lg:px-8 lg:pb-36 lg:pt-10">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-visible rounded-4xl bg-[linear-gradient(135deg,#dff3ff_0%,#c6ebff_32%,#9fdbff_62%,#dff6ff_100%)] shadow-[0_32px_80px_rgba(44,102,146,0.18)] ring-1 ring-white/60">
            <div className="grid min-h-160 items-stretch gap-8 px-6 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-8">
              <div className="relative z-10 flex flex-col justify-between rounded-[1.8rem] bg-[linear-gradient(180deg,#0d1f39_0%,#122a4a_45%,#163a64_100%)] p-8 text-white shadow-[0_24px_60px_rgba(10,28,52,0.34)] lg:p-10">
                <div className="space-y-6">
                  <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
                    Proveedor confiable de hielo de alta calidad
                  </span>
                  <div className="space-y-4">
                    <p className="text-sm font-medium text-cyan-100/85">
                      A un solo clic para eventos, restaurantes, negocios y celebraciones que necesitan hielo de calidad sin complicaciones.
                    </p>
                    <h1 className="max-w-xl text-5xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.45rem]">
                      El hielo que nunca falla
                    </h1>
                    <p className="max-w-lg text-base leading-7 text-slate-200 sm:text-lg">
                      Hielo de alta calidad para eventos, restaurantes, negocios y celebraciones. Pide fácil por WhatsApp y recibe una solución rápida, segura y profesional.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="/pedir-hielo"
                      className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_16px_35px_rgba(34,211,238,0.34)] transition hover:bg-white"
                    >
                      ¡Pídelo ahora!
                    </Link>
                    <Link
                      href="/contacto"
                      className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/8 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/14"
                    >
                      Solicitar presupuesto
                    </Link>
                  </div>

                  <p className="text-sm font-semibold text-cyan-100/90">
                    A un solo clic · Atención directa por WhatsApp
                  </p>
                </div>

                <div className="grid gap-4 border-t border-white/10 pt-6 text-sm text-slate-200 sm:grid-cols-3">
                  <div>
                    <p className="text-2xl font-black text-white">24h</p>
                    <p>Pedido rápido y atención directa</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">4</p>
                    <p>Soluciones para bebidas y conservación</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-white">100%</p>
                    <p>Calidad garantizada en cada entrega</p>
                  </div>
                </div>
              </div>

              <div className="relative min-h-105 overflow-hidden rounded-[1.8rem] bg-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] ring-1 ring-white/55">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: heroImage }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.72),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(34,211,238,0.22),transparent_32%)]" />

                <div className="relative flex h-full flex-col justify-between p-6 lg:p-8">
                  <div className="ml-auto max-w-56 rounded-3xl border border-white/55 bg-white/65 p-4 backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">
                      Operativa premium
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      Hielo listo para eventos, barras, restaurantes y celebraciones.
                    </p>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div className="max-w-sm rounded-[1.7rem] border border-white/45 bg-white/16 p-5 text-white backdrop-blur-md">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100">
                        Imagen de marca
                      </p>
                      <p className="mt-3 text-2xl font-bold leading-tight">
                        Mantén tus bebidas perfectamente frías durante todo tu evento.
                      </p>
                    </div>

                    <div className="hidden rounded-[1.6rem] border border-white/45 bg-slate-950/70 px-5 py-4 text-right text-white shadow-[0_18px_45px_rgba(15,23,42,0.22)] backdrop-blur md:block">
                      <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">
                        Cobertura
                      </p>
                      <p className="mt-2 text-3xl font-black">Eventos + negocios</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-20 bg-[linear-gradient(180deg,rgba(239,248,255,0),#eff8ff)] lg:block" />
          </div>

          <div className="relative z-20 mt-14 grid gap-5 md:grid-cols-3 lg:mt-16 lg:px-6 xl:px-8">
            {floatingCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-[1.75rem] border border-white/80 bg-white p-6 shadow-[0_22px_50px_rgba(15,39,71,0.12)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(15,39,71,0.16)] lg:min-h-55"
              >
                <div className={`h-1.5 w-20 rounded-full bg-linear-to-r ${card.accent}`} />
                <h2 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-slate-950">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {card.description}
                </p>
                <span className="mt-6 inline-flex items-center text-sm font-semibold text-sky-700 transition group-hover:text-slate-950">
                  Ver solución
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-12 pt-12 lg:px-8 lg:pb-18 lg:pt-16">
        <div className="mx-auto max-w-7xl rounded-4xl bg-white/72 px-0 py-0 lg:rounded-[2.25rem]">
          <div className="mb-10 flex flex-col gap-4 px-1 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">
                Productos
              </p>
              <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-slate-950">
                Formatos pensados para cada ritmo de servicio
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Soluciones profesionales para eventos, restaurantes y negocios con calidad garantizada y servicio excepcional en cada entrega.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.title}
                className="group overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-[0_22px_45px_rgba(24,70,110,0.08)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(24,70,110,0.12)]"
              >
                <div
                  className="relative h-45 overflow-hidden bg-slate-950 bg-cover bg-center"
                  style={{ backgroundImage: `url('${product.image}')` }}
                >
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,23,44,0.1)_0%,rgba(6,23,44,0.42)_100%)]" />
                </div>

                <div className="p-5 lg:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#ebf9ff_0%,#d7f0ff_100%)] text-sky-500">
                      <ProductIcon type={product.icon} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-2xl font-black tracking-[-0.03em] text-slate-950">
                        {product.title}
                      </p>
                      <p className="mt-1 text-[0.96rem] leading-7 text-slate-600">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={product.href}
                      className="inline-flex items-center justify-center rounded-full border border-sky-300 px-4 py-2.5 text-sm font-semibold text-sky-700 transition hover:border-sky-400 hover:text-slate-950"
                    >
                      Ver producto
                    </Link>
                    <a
                      href={`https://wa.me/34655166587?text=${encodeURIComponent(product.whatsappMessage)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
                    >
                      Pedir por WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14 lg:px-8 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div
            className="relative overflow-hidden rounded-4xl text-white shadow-[0_28px_70px_rgba(7,26,49,0.26)]"
            style={{
              backgroundImage: "url('/images/nordika/arcones-banner.jpeg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,20,45,0.9)_0%,rgba(3,20,45,0.82)_28%,rgba(3,20,45,0.42)_52%,rgba(3,20,45,0.08)_100%)]" />
            <div className="relative min-h-76 px-6 py-8 sm:px-8 lg:min-h-60 lg:px-10 lg:py-10">
              <div className="max-w-xl lg:max-w-md">
                <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-300">
                  Alquiler de arcones
                </p>
                <h2 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl">
                  Mantén tus bebidas perfectamente frías
                </h2>
                <p className="mt-4 max-w-lg text-base leading-7 text-slate-100">
                  Arcones refrigeradores de alta capacidad para bodas, celebraciones al aire libre, eventos corporativos y fiestas. Conserva el hielo por más tiempo y asegura bebidas refrescantes durante todo tu evento.
                </p>
                <Link
                  href="/arcones"
                  className="mt-7 inline-flex items-center justify-center rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_16px_36px_rgba(34,211,238,0.28)] transition hover:bg-white"
                >
                  Consultar arcones
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-4xl border border-white/70 bg-[linear-gradient(180deg,#ffffff_0%,#eef7ff_100%)] shadow-[0_24px_55px_rgba(34,94,140,0.08)]">
          <div className="grid gap-0 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#081b35_0%,#0b294f_54%,#0f4c81_100%)] px-8 py-10 text-white lg:px-10 lg:py-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(103,232,249,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.08),transparent_30%)]" />
              <div className="relative max-w-md">
                <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-300">
                  Beneficios
                </p>
                <h2 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl">
                  Un servicio pensado para que el hielo llegue y responda.
                </h2>
                <p className="mt-5 text-base leading-7 text-slate-200">
                  Cerramos cada pedido con una operativa simple: producto bien presentado, atención directa y capacidad para responder tanto a una celebración puntual como a un negocio con ritmo continuo.
                </p>

                <div className="mt-8 grid gap-3 text-sm text-cyan-100 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3">Pedidos por WhatsApp</div>
                  <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3">Eventos y hostelería</div>
                  <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3">Entrega coordinada</div>
                  <div className="rounded-2xl border border-white/12 bg-white/8 px-4 py-3">Arcones disponibles</div>
                </div>

                <Link
                  href="/contacto"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_16px_35px_rgba(34,211,238,0.28)] transition hover:bg-white"
                >
                  Hablar con Nordika Ice
                </Link>
              </div>
            </div>

            <div className="px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
              <div className="grid gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => {
                  const isFeaturedBenefit = benefit.value === "04";

                  return (
                  <article
                    key={benefit.value}
                    className={[
                      "rounded-[1.7rem] p-5 transition hover:-translate-y-1",
                      isFeaturedBenefit
                        ? "border border-slate-900/10 bg-[linear-gradient(135deg,#081b35_0%,#0b294f_54%,#0f4c81_100%)] text-white shadow-[0_24px_48px_rgba(8,27,53,0.22)] hover:shadow-[0_30px_55px_rgba(8,27,53,0.28)]"
                        : "border border-sky-100 bg-white shadow-[0_18px_35px_rgba(15,39,71,0.06)] hover:shadow-[0_24px_45px_rgba(15,39,71,0.1)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div
                        className={[
                          "flex h-12 w-12 items-center justify-center rounded-2xl text-sm font-black",
                          isFeaturedBenefit
                            ? "bg-white/14 text-cyan-100 ring-1 ring-white/14"
                            : "bg-[linear-gradient(135deg,#dff6ff_0%,#a9e3ff_100%)] text-sky-800",
                        ].join(" ")}
                      >
                        {benefit.value}
                      </div>
                      <div
                        className={[
                          "h-px flex-1",
                          isFeaturedBenefit
                            ? "bg-[linear-gradient(90deg,rgba(255,255,255,0.22),rgba(255,255,255,0))]"
                            : "bg-[linear-gradient(90deg,rgba(14,165,233,0.24),rgba(14,165,233,0))]",
                        ].join(" ")}
                      />
                    </div>
                    <p
                      className={[
                        "mt-5 text-xl font-black tracking-[-0.03em]",
                        isFeaturedBenefit ? "text-white" : "text-slate-950",
                      ].join(" ")}
                    >
                      {benefit.title}
                    </p>
                    <p
                      className={[
                        "mt-3 text-sm leading-7",
                        isFeaturedBenefit ? "text-slate-200" : "text-slate-600",
                      ].join(" ")}
                    >
                      {benefit.text}
                    </p>
                    {isFeaturedBenefit ? (
                      <>
                        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">
                          <span className="rounded-full border border-white/12 bg-white/8 px-3 py-2">Eventos</span>
                          <span className="rounded-full border border-white/12 bg-white/8 px-3 py-2">Hostelería</span>
                          <span className="rounded-full border border-white/12 bg-white/8 px-3 py-2">Arcones</span>
                        </div>
                        <Link
                          href={benefit.href}
                          className="mt-6 inline-flex items-center justify-center rounded-full bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_14px_28px_rgba(34,211,238,0.22)] transition hover:bg-white"
                        >
                          {benefit.cta}
                        </Link>
                      </>
                    ) : null}
                  </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-10 bg-[linear-gradient(180deg,#08182d_0%,#0b1f37_100%)] px-6 py-12 text-white lg:px-8 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_auto_auto] lg:items-start lg:justify-between">
          <div className="max-w-md">
            <BrandLogo theme="dark" subtitle="Hielo de alta calidad a un solo clic" />
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Nordika Ice es tu proveedor confiable de servicios de hielo de alta calidad. Especializados en eventos, restaurantes y negocios, ofrecemos soluciones profesionales para mantener tus bebidas perfectamente frías.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
              Navegación
            </p>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              {footerLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[1.7rem] border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
              Contacto
            </p>
            <p className="mt-4 text-3xl font-black text-white">+34 655 166 587</p>
            <p className="mt-2 text-sm text-slate-300">info@nordikaice.es</p>
            <a
              href="https://wa.me/34655166587?text=Hola%20Nordika%20Ice%2C%20quiero%20solicitar%20informaci%C3%B3n"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
