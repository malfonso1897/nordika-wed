export type NavigationItem = {
  label: string;
  href: string;
};

export type CustomerSegment = {
  title: string;
  text: string;
  accent: string;
};

export type PublicProduct = {
  name: string;
  text: string;
  image: string;
  badge: string;
};

export type Benefit = {
  title: string;
  text: string;
};

export type AdminKpi = {
  label: string;
  value: string;
  detail: string;
};

export type AdminOrder = {
  client: string;
  product: string;
  zone: string;
  status: string;
  time: string;
};

export type AdminStat = {
  label: string;
  value: string;
};

export type AdminRoute = {
  name: string;
  progress: string;
  width: string;
};

export const whatsappNumber = "34655166587";

export const publicNavigation: NavigationItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Pedir hielo", href: "/pedir-hielo" },
  { label: "Eventos", href: "/eventos" },
  { label: "Hostelería", href: "/hosteleria" },
  { label: "Productos", href: "/productos" },
  { label: "Arcones", href: "/arcones" },
  { label: "Contacto", href: "/contacto" },
];

export const customerSegments: CustomerSegment[] = [
  {
    title: "Necesito hielo hoy",
    text: "Respuesta rápida para pedidos urgentes con entrega coordinada en franjas operativas.",
    accent: "from-cyan-300/40 to-white/5",
  },
  {
    title: "Tengo un evento",
    text: "Planificación de volumen, formato y apoyo con arcones para bodas, caterings y fiestas.",
    accent: "from-sky-300/40 to-white/5",
  },
  {
    title: "Soy un negocio",
    text: "Suministro recurrente para hostelería, restauración, retail y operativas con picos de consumo.",
    accent: "from-cyan-200/35 to-white/5",
  },
];

export const publicProducts: PublicProduct[] = [
  {
    name: "Hielo Cubitos",
    text: "Formato versátil y cristalino para servicio de bebidas, mesas frías y consumo diario.",
    image: "/images/nordika/hielo-cubitos.jpeg",
    badge: "01",
  },
  {
    name: "Hielo Pilé",
    text: "Textura ideal para coctelería, enfriado rápido de botellas y presentaciones premium.",
    image: "/images/nordika/hielo-pile.jpeg",
    badge: "02",
  },
  {
    name: "Hielo en Escamas",
    text: "Pensado para conservación de producto fresco, vitrinas y necesidades técnicas de frío.",
    image: "/images/nordika/hielo-escamas.jpeg",
    badge: "03",
  },
  {
    name: "Hielo Seco",
    text: "Solución especial para logística térmica, efectos visuales y aplicaciones de alta exigencia.",
    image: "/images/nordika/hielo-seco.jpeg",
    badge: "04",
  },
];

export const publicBenefits: Benefit[] = [
  {
    title: "Entrega rápida",
    text: "Cobertura ágil en Madrid y alrededores con ventanas de entrega adaptadas al servicio.",
  },
  {
    title: "Calidad garantizada",
    text: "Hielo limpio, homogéneo y preparado para responder a estándares de eventos y hostelería.",
  },
  {
    title: "Atención directa",
    text: "Gestión comercial inmediata por WhatsApp para presupuestos, incidencias y seguimiento.",
  },
  {
    title: "Soluciones para eventos y negocios",
    text: "Desde un pedido puntual hasta una operativa recurrente con apoyo logístico y arcones.",
  },
];

export const serviceHighlights = [
  "Pedidos urgentes el mismo día",
  "Presupuestos para eventos y producciones",
  "Suministro recurrente para hostelería",
  "Alquiler y control de arcones refrigerados",
];

export const chestFreezerFeatures = [
  "Gran capacidad para puntos de alto consumo",
  "Ideal para eventos, barras y campañas estacionales",
  "Control comercial rápido por WhatsApp",
];

export const footerColumns = {
  servicios: ["Pedido rápido", "Eventos", "Hostelería", "Alquiler de arcones"],
  zona: ["Madrid centro", "Pozuelo y oeste", "Corredor norte", "Cobertura diaria bajo planificación"],
  legal: ["Aviso legal", "Política de privacidad", "Cookies básicas"],
};

export const adminMenuItems = [
  "Resumen",
  "Pedidos",
  "Clientes",
  "Eventos",
  "Arcones",
  "Productos",
  "Rutas",
  "Mensajes",
  "Ajustes",
];

export const adminKpis: AdminKpi[] = [
  {
    label: "Pedidos hoy",
    value: "28",
    detail: "+12% frente a ayer",
  },
  {
    label: "Entregas en ruta",
    value: "14",
    detail: "6 vehículos operativos",
  },
  {
    label: "Clientes recurrentes",
    value: "136",
    detail: "Actividad estable semanal",
  },
  {
    label: "Presupuestos abiertos",
    value: "17",
    detail: "5 con seguimiento hoy",
  },
];

export const recentOrders: AdminOrder[] = [
  {
    client: "Hotel Eurostars Madrid Tower",
    product: "Hielo Cubitos 100 kg",
    zone: "Madrid Centro",
    status: "Confirmado",
    time: "10:32",
  },
  {
    client: "Catering El Buen Sabor",
    product: "Hielo Premium 200 kg",
    zone: "Pozuelo de Alarcón",
    status: "En reparto",
    time: "09:58",
  },
  {
    client: "Restaurante La Terraza",
    product: "Hielo Escamas 150 kg",
    zone: "Las Rozas",
    status: "Pendiente",
    time: "09:21",
  },
  {
    client: "Eventos Premium S.L.",
    product: "Hielo Premium 300 kg",
    zone: "Madrid Centro",
    status: "Confirmado",
    time: "08:47",
  },
  {
    client: "Hotel Ritz Madrid",
    product: "Hielo Cubitos 150 kg",
    zone: "Madrid Centro",
    status: "Entregado",
    time: "08:15",
  },
];

export const commercialActivity: AdminStat[] = [
  { label: "Leads nuevos", value: "22" },
  { label: "Solicitudes por correo", value: "35" },
  { label: "Eventos de la semana", value: "9" },
];

export const freezerStatus: AdminStat[] = [
  { label: "Disponibles", value: "42" },
  { label: "Reservados", value: "14" },
  { label: "Mantenimiento", value: "4" },
];

export const todayRoutes: AdminRoute[] = [
  { name: "Ruta Centro", progress: "4/6", width: "67%" },
  { name: "Ruta Norte", progress: "2/5", width: "40%" },
  { name: "Ruta Oeste", progress: "3/4", width: "75%" },
];

export const quickActions = [
  "Nuevo pedido",
  "Crear presupuesto",
  "Registrar cliente",
  "Asignar ruta",
];

export const orderStatusStyles: Record<string, string> = {
  Confirmado: "bg-cyan-400/15 text-cyan-200 ring-1 ring-inset ring-cyan-300/25",
  "En reparto": "bg-sky-400/15 text-sky-200 ring-1 ring-inset ring-sky-300/25",
  Pendiente: "bg-amber-400/15 text-amber-100 ring-1 ring-inset ring-amber-300/25",
  Entregado: "bg-emerald-400/15 text-emerald-100 ring-1 ring-inset ring-emerald-300/25",
};