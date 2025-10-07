import { DOGS } from "../data/dogs";

const sleep = (ms = 300) => new Promise(r => setTimeout(r, ms));


export async function fetchDogs(params = {}) {
  const { q="", disponible, energia, tamanio, page=1, pageSize=12 } = params;
  await sleep();
  let data = [...DOGS];

  if (typeof disponible === "boolean") data = data.filter(d => d.disponible === disponible);
  if (energia)  data = data.filter(d => d.nivel_energia === energia);
  if (tamanio)  data = data.filter(d => d.tamanio === tamanio);
  if (q) {
    const term = q.toLowerCase();
    data = data.filter(d =>
      d.nombre.toLowerCase().includes(term) ||
      d.raza.toLowerCase().includes(term) ||
      d.descripcion.toLowerCase().includes(term)
    );
  }
  const total = data.length;
  const start = (page-1)*pageSize, end = start + pageSize;
  return { data: data.slice(start,end), total, page, pageSize, totalPages: Math.max(1, Math.ceil(total/pageSize)) };
}

export async function fetchDogById(id) {
  await sleep();
  const dog = DOGS.find(d => d.id === id) || null;
  return { data: dog };
}