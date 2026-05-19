"use client";

import { useState } from "react";

const contactEmail = "info@nordikaice.es";

const clientTypes = ["Particular", "Evento", "Negocio"] as const;
const productOptions = [
  "Hielo Cubitos",
  "Hielo Pilé",
  "Hielo en Escamas",
  "Hielo Seco",
  "Arcón",
] as const;

type ClientType = (typeof clientTypes)[number];
type ProductOption = (typeof productOptions)[number];

type OrderRequestFormProps = {
  heading: string;
  description: string;
  submitLabel?: string;
  defaultClientType?: ClientType;
  defaultProduct?: ProductOption;
  defaultObservations?: string;
};

type FormState = {
  name: string;
  phone: string;
  clientType: ClientType;
  product: ProductOption;
  quantity: string;
  address: string;
  date: string;
  schedule: string;
  observations: string;
};

function formatDate(date: string) {
  if (!date) {
    return "No indicada";
  }

  const [year, month, day] = date.split("-");

  if (!year || !month || !day) {
    return date;
  }

  return `${day}/${month}/${year}`;
}

export default function OrderRequestForm({
  heading,
  description,
  submitLabel = "Enviar solicitud por correo",
  defaultClientType = "Particular",
  defaultProduct = "Hielo Cubitos",
  defaultObservations = "",
}: OrderRequestFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    clientType: defaultClientType,
    product: defaultProduct,
    quantity: "",
    address: "",
    date: "",
    schedule: "",
    observations: defaultObservations,
  });
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  function updateField<Key extends keyof FormState>(field: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function validateForm() {
    if (!form.name.trim()) {
      return "Indica tu nombre o empresa.";
    }

    if (!form.phone.trim()) {
      return "Indica un teléfono de contacto.";
    }

    if (!form.quantity.trim()) {
      return "Indica una cantidad aproximada.";
    }

    return "";
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateForm();

    if (validationError) {
      setSuccessMessage("");
      setErrorMessage(validationError);
      return;
    }

    const message = [
      "Hola Nordika Ice, quiero solicitar información o activar un pedido.",
      "",
      `Nombre: ${form.name || "No indicado"}`,
      `Teléfono: ${form.phone || "No indicado"}`,
      `Tipo de cliente: ${form.clientType}`,
      `Producto: ${form.product}`,
      `Cantidad aproximada: ${form.quantity || "No indicada"}`,
      `Dirección: ${form.address || "No indicada"}`,
      `Fecha: ${formatDate(form.date)}`,
      `Horario: ${form.schedule || "No indicado"}`,
      `Observaciones: ${form.observations || "Sin observaciones"}`,
    ].join("\n");

    const subject = `Solicitud Nordika Ice · ${form.clientType} · ${form.product}`;
    const url = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

    setErrorMessage("");
    setSuccessMessage("Hemos preparado un correo con tu solicitud.");
    window.location.href = url;
  }

  return (
    <section className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/35 backdrop-blur sm:p-8">
      <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-6 sm:p-7">
        <p className="text-sm font-black uppercase tracking-[0.26em] text-cyan-200">Solicitud guiada</p>
        <h2 className="mt-3 text-3xl font-black text-white">{heading}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">{description}</p>

        <form className="mt-8 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Nombre
            <input
              type="text"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none"
              placeholder="Nombre o empresa"
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Teléfono
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none"
              placeholder="Teléfono de contacto"
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Tipo de cliente
            <select
              value={form.clientType}
              onChange={(event) => updateField("clientType", event.target.value as ClientType)}
              className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white focus:outline-none"
            >
              {clientTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Producto
            <select
              value={form.product}
              onChange={(event) => updateField("product", event.target.value as ProductOption)}
              className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white focus:outline-none"
            >
              {productOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Cantidad aproximada
            <input
              type="text"
              value={form.quantity}
              onChange={(event) => updateField("quantity", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none"
              placeholder="Ej. 150 kg o 2 arcones"
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Dirección
            <input
              type="text"
              value={form.address}
              onChange={(event) => updateField("address", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none"
              placeholder="Dirección de entrega o servicio"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Fecha
            <input
              type="date"
              value={form.date}
              onChange={(event) => updateField("date", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200">
            Horario
            <input
              type="text"
              value={form.schedule}
              onChange={(event) => updateField("schedule", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none"
              placeholder="Ej. 10:00 - 12:00"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-slate-200 md:col-span-2">
            Observaciones
            <textarea
              rows={5}
              value={form.observations}
              onChange={(event) => updateField("observations", event.target.value)}
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none"
              placeholder="Accesos, montaje, frecuencia, tipo de servicio o cualquier detalle importante"
            />
          </label>

          <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2 text-sm leading-6">
              <p className="text-slate-400">
                Este formulario prepara un correo a {contactEmail} con tu solicitud lista para enviar.
              </p>
              {errorMessage ? <p className="text-rose-300">{errorMessage}</p> : null}
              {successMessage ? <p className="text-emerald-300">{successMessage}</p> : null}
            </div>
            <button
              type="submit"
              className="rounded-2xl bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-300"
            >
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}