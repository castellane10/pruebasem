import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Hero from "../components/Hero";
import { fetchNewsById } from "../services/newsApi";

export default function NewsDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    (async () => {
      setLoading(true);
      const res = await fetchNewsById(id);
      if (active) {
        setItem(res.data);
        setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <div className="px-6 py-10">Cargando…</div>;
  if (!item) return <div className="px-6 py-10">No encontramos esta noticia.</div>;

  return (
    <>
      <Hero message="¡Infórmate de nuestras actividades!" />

      <article className="mx-auto max-w-4xl px-6 py-12">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900 sm:text-4xl">{item.title}</h1>
        </header>

        <div className="mt-8 space-y-6 text-neutral-700 leading-relaxed">
          {item.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <figure className="mt-10">
          <img
            src={item.detailImage}
            alt={item.title}
            className="w-full rounded-2xl object-cover"
          />
        </figure>

        <div className="mt-10">
          <Link
            to="/noticias"
            className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <span aria-hidden="true">←</span>
            Regresar a noticias
          </Link>
        </div>
      </article>
    </>
  );
}
