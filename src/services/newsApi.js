import { NEWS } from "../data/news";

const sleep = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchNews() {
  await sleep();
  return { data: NEWS };
}

export async function fetchNewsById(id) {
  await sleep();
  const news = NEWS.find((item) => item.id === id) || null;
  return { data: news };
}
