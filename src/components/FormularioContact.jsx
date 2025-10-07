import { useMemo, useState } from "react";

export default function FormularioContact() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });

  const isValid = useMemo(() => {
    return (
      form.nombre.trim() &&
      /\S+@\S+\.\S+/.test(form.email) &&
      form.telefono.trim() &&
      form.mensaje.trim()
    );
  }, [form]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    alert("¡Gracias! Recibimos tu mensaje.");
    setForm({ nombre: "", email: "", telefono: "", asunto: "", mensaje: "" });
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">Contáctanos</h1>

      <div className="space-y-4 text-neutral-700 max-w-3xl mb-10">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vitae libero sed sem
          euismod tristique. Nulla ornare tristique eleifend. Ut venenatis ex sit amet felis
          sagittis, nec feugiat lorem fermentum. In feugiat mauris sagittis aliquet hendrerit.
        </p>
        <p>
          Curabitur volutpat feugiat vulputate. Vestibulum a bibendum dolor, at laoreet turpis.
          Ut commodo tincidunt augue nec vehicula. Mauris ullamcorper libero nec metus luctus,
          a fringilla dolor suscipit.
        </p>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">Escríbenos</h2>

      <div className="bg-neutral-200 rounded-xl p-6 md:p-8">
        <form
          onSubmit={onSubmit}
          className="max-w-2xl mx-auto"
          aria-labelledby="contact-form-title"
        >
          <h3 id="contact-form-title" className="sr-only">
            Formulario de contacto
          </h3>

          <div className="space-y-5">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-neutral-800">
                Nombre y apellido <span aria-hidden="true">*</span>
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                autoComplete="name"
                value={form.nombre}
                onChange={onChange}
                className="mt-1 block w-full rounded-lg bg-white border border-neutral-300 px-3 py-2
                           focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="Tu nombre completo"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-800">
                Correo electrónico <span aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                className="mt-1 block w-full rounded-lg bg-white border border-neutral-300 px-3 py-2
                           focus:outline-none focus:ring-2 focus:ring-black"
                placeholder="tucorreo@ejemplo.com"
                aria-invalid={form.email && !/\S+@\S+\.\S+/.test(form.email)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="telefono" className="block text-sm font-medium text-neutral-800">
                  Número de teléfono (de WhatsApp) <span aria-hidden="true">*</span>
                </label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.telefono}
                  onChange={onChange}
                  className="mt-1 block w-full rounded-lg bg-white border border-neutral-300 px-3 py-2
                             focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="+502 5555-5555"
                />
              </div>

              <div>
                <label htmlFor="asunto" className="block text-sm font-medium text-neutral-800">
                  Asunto
                </label>
                <input
                  id="asunto"
                  name="asunto"
                  type="text"
                  value={form.asunto}
                  onChange={onChange}
                  className="mt-1 block w-full rounded-lg bg-white border border-neutral-300 px-3 py-2
                             focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="Consulta, donación, adopción…"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-sm font-medium text-neutral-800">
                Tu mensaje <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                required
                rows={6}
                value={form.mensaje}
                onChange={onChange}
                className="mt-1 block w-full rounded-lg bg-white border border-neutral-300 px-3 py-2
                           focus:outline-none focus:ring-2 focus:ring-black resize-y"
                placeholder="Cuéntanos en qué podemos ayudarte"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!isValid}
                className={`px-6 py-2 rounded-lg font-semibold shadow
                 ${isValid
                   ? "bg-black text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                   : "bg-neutral-300 text-neutral-600 cursor-not-allowed"}`}
              >
                Enviar ▸
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}