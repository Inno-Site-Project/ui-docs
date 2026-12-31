import * as React from "react";
import { createRoot } from "react-dom/client";

const query = new URLSearchParams(location.search);
export const lang = query.get("l") === "en" ? "en" : "ru";
const id = query.get("e") ?? "";
document.documentElement.lang = lang;

function theme() {
  const saved = localStorage.getItem("theme");
  document.documentElement.classList.toggle("dark", saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
}
theme();
// Тему меняют на странице документации, событие приходит во все окна примеров.
addEventListener("storage", theme);

// Ссылки в примерах никуда не ведут: окно примера должно остаться на месте.
document.addEventListener("click", (e) => {
  if ((e.target as Element).closest?.('a[href^="#"]')) e.preventDefault();
});

export async function start(examples: Record<string, () => Promise<unknown>>, wrap: (example: React.ReactNode) => React.ReactNode) {
  const load = examples[Object.keys(examples).find((k) => k.endsWith(`/${id}.tsx`)) ?? ""];
  if (!load) return;
  const { default: Example } = (await load()) as { default: React.ComponentType };
  const app = document.getElementById("app")!;
  createRoot(app).render(wrap(<div className={query.has("wide") ? "" : "p-6 max-sm:p-4"}><Example /></div>));
  const send = () => parent.postMessage({ example: id, height: Math.ceil(app.getBoundingClientRect().height) }, location.origin);
  new ResizeObserver(send).observe(app);
}
