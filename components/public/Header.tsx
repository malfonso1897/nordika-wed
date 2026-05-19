import Link from "next/link";

import { publicNavigation, whatsappNumber } from "../../lib/mock-data";
import BrandLogo from "../shared/BrandLogo";

function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-4">
              <BrandLogo theme="dark" size="compact" />
            </Link>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Link
                href="/ingresar"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-black text-white transition hover:bg-white/10"
              >
                Ingresar
              </Link>
              <Link
                href="/pedir-hielo"
                className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-black text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
              >
                Pedir ahora
              </Link>
              <a
                href={whatsappLink(
                  "Hola Nordika Ice, quiero hablar con vuestro equipo.\n\nProducto:\nCantidad:\nDirección:\nFecha:\nObservaciones:",
                )}
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-black text-white transition hover:bg-white/15"
              >
                Hablar por WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <nav className="scrollbar-none flex gap-2 overflow-x-auto pb-1 text-sm font-semibold text-slate-200 [&::-webkit-scrollbar]:hidden">
              {publicNavigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-2.5 transition hover:border-cyan-300/30 hover:bg-white/10 hover:text-cyan-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <a
              href={whatsappLink(
                "Hola Nordika Ice, quiero solicitar presupuesto.\n\nProducto:\nCantidad estimada:\nDirección:\nFecha:\nObservaciones:",
              )}
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-black text-white transition hover:bg-white/15"
            >
              Solicitar presupuesto
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}