import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

function resolveSiteUrl() {
  const configuredUrl = process.env.SITE_URL;
  const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const previewUrl = process.env.VERCEL_URL;
  const fallbackUrl = productionUrl ?? previewUrl ?? "http://localhost:3000";
  const rawUrl = configuredUrl || fallbackUrl;

  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
    return rawUrl;
  }

  return `https://${rawUrl}`;
}

const siteUrl = resolveSiteUrl();

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nordika Ice | Suministro premium de hielo en Madrid",
    template: "%s | Nordika Ice",
  },
  description:
    "Suministro premium de hielo para eventos, hostelería y negocios. Pedidos rápidos, presupuestos por WhatsApp y alquiler de arcones en Madrid y alrededores.",
  keywords: [
    "hielo Madrid",
    "pedido de hielo",
    "hielo para eventos",
    "hielo para hostelería",
    "alquiler de arcones",
    "Nordika Ice",
  ],
  openGraph: {
    title: "Nordika Ice | Suministro premium de hielo en Madrid",
    description:
      "Pedidos rápidos de hielo, soluciones para eventos, hostelería y arcones refrigerados con atención directa por WhatsApp.",
    url: "/",
    siteName: "Nordika Ice",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nordika Ice | Suministro premium de hielo en Madrid",
    description:
      "Pedidos rápidos de hielo, soluciones para eventos, hostelería y arcones refrigerados.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
