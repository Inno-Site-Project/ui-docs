import type { LibId, Text } from "./types";

type Snippet = { lang: string; code: string | Text };

/** Приставка открытых переменных CSS. */
export const varPrefix: Record<LibId, string> = { ui: "--iu-", "corporate-ui": "--ic-" };

export function snippets(lib: LibId): Record<string, Snippet> {
  const pkg = `@innomart/${lib}`;
  const v = varPrefix[lib];
  return {
    npm: { lang: "bash", code: `npm install ${pkg}` },
    "css-file": { lang: "ts", code: `import "${pkg}/styles.css";` },
    "css-tailwind": { lang: "css", code: `@layer theme, base, innomart, components, utilities;\n@import "tailwindcss";\n@import "${pkg}/styles.layer.css";` },
    "title-font": { lang: "tsx", code: [`import { titleFont } from "${pkg}";\n\n<h1 className={titleFont("Заказы")}>Заказы</h1>`, `import { titleFont } from "${pkg}";\n\n<h1 className={titleFont("Orders")}>Orders</h1>`] },
    fonts: {
      lang: "html",
      code: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400..700&family=Unbounded:wght@${lib === "ui" ? "600" : "400..600"}&display=swap" />`,
    },
    "fonts-next": {
      lang: "tsx",
      code: `import { Onest, Unbounded } from "next/font/google";\n\nconst text = Onest({ subsets: ["latin", "cyrillic"], variable: "${v}font-ui" });\nconst title = Unbounded({ subsets: ["latin", "cyrillic"], variable: "${v}font-title" });\n\n<html className={\`\${text.variable} \${title.variable}\`}>`,
    },
    "link-next": { lang: "tsx", code: `import { NextLinkProvider } from "${pkg}/next";\n\n<NextLinkProvider>{children}</NextLinkProvider>` },
    "link-other": {
      lang: "tsx",
      code: `import { Link as RouterLink } from "react-router";\nimport { LinkProvider } from "${pkg}";\n\nconst AppLink = ({ href, ...props }) => <RouterLink to={href} {...props} />;\n\n<LinkProvider component={AppLink}>{children}</LinkProvider>`,
    },
    locale: { lang: "tsx", code: `import { UiLocaleProvider } from "${pkg}";\n\n<UiLocaleProvider locale="uz">{children}</UiLocaleProvider>` },
    theme: { lang: "ts", code: `document.documentElement.classList.toggle("dark", isDark);` },
    brand: {
      lang: "css",
      code:
        lib === "ui"
          ? `:root {\n  ${v}brand: #0a7d57;\n  ${v}brand-hover: #086847;\n  ${v}brand-foreground: #ffffff;\n  ${v}brand-soft: #d6f0e4;\n  ${v}brand-soft-foreground: #087050;\n}`
          : `:root {\n  ${v}brand: #0a7d57;\n  ${v}brand-hover: #086847;\n  ${v}brand-strong: #087050;\n  ${v}brand-deep: #064d37;\n}`,
    },
    providers: {
      lang: "tsx",
      code:
        lib === "ui"
          ? `import { ToastProvider, TooltipProvider } from "${pkg}";\n\n<TooltipProvider>\n  <ToastProvider>{children}</ToastProvider>\n</TooltipProvider>`
          : `import { ToastProvider } from "${pkg}";\n\n<ToastProvider>{children}</ToastProvider>`,
    },
  };
}
