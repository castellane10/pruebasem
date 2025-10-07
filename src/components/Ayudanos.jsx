import ayudanos1 from "../assets/ayudanos_1.png";
import ayudanos2 from "../assets/ayudanos_2.png";
import ayudanos3 from "../assets/ayudanos_3.png";
import ayudanos4 from "../assets/ayudanos_4.png";

const DESCRIPTION_TEXT =
  "Curabitur volutpat feugiat vulputate. Vestibulum a bibendum dolor, at laoreet turpis. Ut commodo tincidunt augue nec vehicula. Mauris ullamcorper libero nec metus luctus, a fringilla dolor suscipit. Ut scelerisque ultricies ante, et pretium justo mattis at.";

const HELP_BLOCKS = [
  {
    id: "economico",
    title: "Donativo Económico",
    description: DESCRIPTION_TEXT,
    image: ayudanos1,
    bg: "bg-sky-100",
    text: "text-sky-900",
    reverse: false,
  },
  {
    id: "alimentos",
    title: "Donativo de Alimentos",
    description: DESCRIPTION_TEXT,
    image: ayudanos2,
    bg: "bg-amber-100",
    text: "text-amber-900",
    reverse: true,
  },
  {
    id: "material",
    title: "Donativo Material",
    description: DESCRIPTION_TEXT,
    image: ayudanos3,
    bg: "bg-sky-100",
    text: "text-sky-900",
    reverse: false,
  },
  {
    id: "voluntariado",
    title: "Voluntariado",
    description: DESCRIPTION_TEXT,
    image: ayudanos4,
    bg: "bg-amber-100",
    text: "text-amber-900",
    reverse: true,
  },
];

export default function Ayudanos() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <header className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-neutral-900">Ayúdanos</h2>
        <p className="mt-4 text-neutral-700 leading-relaxed">
          Existen muchas formas de apoyar a Huellitas. Elige la que mejor se adapte a ti y ayúdanos a seguir cambiando vidas.
        </p>
      </header>

      <div className="mt-12 space-y-10">
        {HELP_BLOCKS.map((block) => (
          <article
            key={block.id}
            className="overflow-hidden rounded-3xl border border-neutral-200 shadow-lg"
          >
            <div
              className={`flex flex-col ${block.reverse ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              <div className="md:w-1/2">
                <img
                  src={block.image}
                  alt={block.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div
                className={`md:w-1/2 ${block.bg} ${block.text} px-6 py-8 sm:px-10 sm:py-12 flex flex-col justify-center`}
              >
                <h3 className="text-2xl font-semibold">{block.title}</h3>
                <p className="mt-4 text-sm leading-relaxed sm:text-base">
                  {block.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="/contacto"
          className="inline-flex items-center justify-center rounded-full bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Contáctanos
        </a>
      </div>
    </section>
  );
}
