import type { Metadata } from "next";
import Link from "next/link";

import BrandLogo from "../../components/shared/BrandLogo";
import { hasConfiguredDemoAdminCredentials } from "../../lib/auth";

export const metadata: Metadata = {
  title: "Ingresar",
  description: "Acceso temporal para dueños y administradores de Nordika Ice.",
};

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
    next?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const hasError = params?.error === "1";
  const nextPath = params?.next && params.next.startsWith("/") ? params.next : "/admin";
  const hasConfiguredCredentials = hasConfiguredDemoAdminCredentials();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#dff5ff_0%,#f8fbff_48%,#ebf4ff_100%)] px-4 py-10 text-slate-950 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.14)] lg:grid lg:grid-cols-[1.05fr_0.95fr]">
        <section className="bg-[linear-gradient(160deg,#0d213d_0%,#12345f_52%,#175281_100%)] px-8 py-10 text-white sm:px-10 lg:px-12 lg:py-12">
          <BrandLogo theme="dark" size="compact" />
          <p className="mt-10 text-sm font-black uppercase tracking-[0.28em] text-cyan-200">
            Acceso interno
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
            Ingresar al panel de administración
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-200">
            Esta pantalla es temporal y sirve para limitar el acceso al panel interno mientras se
            define la autenticación definitiva.
          </p>

          <div className="mt-8 rounded-[1.75rem] border border-white/12 bg-white/8 p-6 backdrop-blur-sm">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-cyan-200">
              Acceso de demostración
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-200">
              Esta pantalla protege el panel interno con un acceso temporal. En un despliegue en
              Vercel, las credenciales deben configurarse como variables de entorno.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              {hasConfiguredCredentials
                ? "Las credenciales están cargadas en el entorno actual, pero no se muestran en la interfaz."
                : "No hay credenciales configuradas en este entorno. Antes de compartir la demo, define ADMIN_DEMO_USER y ADMIN_DEMO_PASSWORD."}
            </p>
          </div>
        </section>

        <section className="px-8 py-10 sm:px-10 lg:px-12 lg:py-12">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-700">
                Panel Nordika Ice
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-[-0.04em] text-slate-950">
                Acceso administradores
              </h2>
            </div>

            <Link
              href="/"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-sky-300 hover:text-sky-700"
            >
              Volver
            </Link>
          </div>

          <form action="/api/admin-login" method="post" className="mt-10 space-y-5">
            <input type="hidden" name="next" value={nextPath} />

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">Usuario</span>
              <input
                type="text"
                name="username"
                placeholder="Usuario de acceso"
                autoComplete="username"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:bg-white"
                required
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold text-slate-700">Contraseña</span>
              <input
                type="password"
                name="password"
                placeholder="Contraseña"
                autoComplete="current-password"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:bg-white"
                required
              />
            </label>

            {hasError ? (
              <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                Usuario o contraseña incorrectos.
              </p>
            ) : null}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-6 py-4 text-sm font-black text-white shadow-[0_18px_35px_rgba(15,23,42,0.2)] transition hover:bg-sky-700"
            >
              Ingresar al panel
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}