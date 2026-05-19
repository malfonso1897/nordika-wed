import type { Metadata } from "next";

import EventosPageClient from "./EventosPageClient";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Hielo y arcones para bodas, fiestas, caterings y eventos. Calcula una estimación rápida y solicita presupuesto por WhatsApp.",
};

export default function EventosPage() {
  return <EventosPageClient />;
}