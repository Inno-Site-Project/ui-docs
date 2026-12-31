/* Помощники примеров. В коде, который видит читатель, их нет: t("Да", "Yes") превращается в строку его языка. */
export type Lang = "ru" | "en";

const lang: Lang = typeof location !== "undefined" && new URLSearchParams(location.search).get("l") === "en" ? "en" : "ru";

export const t = (ru: string, en: string) => (lang === "en" ? en : ru);
export const asset = (name: string) => `${import.meta.env.BASE_URL}images/${name}`;
