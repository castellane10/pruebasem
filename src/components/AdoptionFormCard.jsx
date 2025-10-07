import { useEffect, useState } from "react";

export default function AdoptionFormCard({ dog }) {
  const [fileName, setFileName] = useState("");
  const [formValues, setFormValues] = useState({
    fullName: "",
    dogName: dog?.nombre ?? "",
    phone: "",
  });

  useEffect(() => {
    setFormValues((prev) => ({ ...prev, dogName: dog?.nombre ?? "" }));
  }, [dog]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event) => {
    const [file] = event.target.files || [];
    setFileName(file ? file.name : "");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // TODO: integrar con backend cuando esté disponible
  };

  const downloadUrl = "/docs/formulario-adopcion.pdf";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 rounded-3xl bg-neutral-200/70 p-6 shadow-inner sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className="block text-sm font-medium text-neutral-700">
            Nombre y apellido *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={formValues.fullName}
            onChange={handleChange}
            className="mt-2 h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          />
        </div>

        <div>
          <label htmlFor="dogName" className="block text-sm font-medium text-neutral-700">
            Nombre del perrito *
          </label>
          <input
            id="dogName"
            name="dogName"
            type="text"
            required
            value={formValues.dogName}
            onChange={handleChange}
            className="mt-2 h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-neutral-700">
            Número de teléfono (de WhatsApp) *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            pattern="[0-9+\s-]{8,15}"
            placeholder="Ej. +502 1234 5678"
            value={formValues.phone}
            onChange={handleChange}
            className="mt-2 h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          />
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-neutral-700">Descargue el formulario aquí</p>
          <a
            href={downloadUrl}
            download
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-neutral-300 px-5 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            Descargar formulario
            <span aria-hidden="true" className="text-base">⇩</span>
          </a>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-neutral-700" htmlFor="adoption-file">
            Cargue el documento PDF aquí *
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center">
            <label
              htmlFor="adoption-file"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-neutral-300 px-5 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
            >
              Cargar formulario
              <span aria-hidden="true" className="text-base">⇧</span>
            </label>
            <input
              id="adoption-file"
              type="file"
              required
              accept="application/pdf"
              onChange={handleFileChange}
              className="sr-only"
            />
            <p className="text-xs text-neutral-500 sm:ml-2">
              {fileName || "Sin archivos seleccionados"}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-sky-400 px-8 text-sm font-semibold text-white transition hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
        >
          Enviar
          <span aria-hidden="true">➜</span>
        </button>
      </div>
    </form>
  );
}
