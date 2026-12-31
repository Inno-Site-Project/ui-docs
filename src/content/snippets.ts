import type { LibId, Text } from "./types";

type Snippet = { lang: string; code: string | Text };

const raw = (lib: LibId) => `https://github.com/Inno-Site-Project/${lib}/archive/refs/heads/main.tar.gz`;

export function snippets(lib: LibId): Record<string, Snippet> {
  const pkg = `@innomart/${lib}`;
  return {
    npm: { lang: "bash", code: `npm install ${pkg}` },
    github: { lang: "bash", code: `npm install ${raw(lib)} tailwindcss tw-animate-css` },
    "css-file": { lang: "ts", code: `import "${pkg}/styles.css";` },
    "css-tailwind": { lang: "css", code: `@import "tailwindcss";\n@import "tw-animate-css";\n@import "${pkg}/styles/tokens.css";` },
    "css-github": { lang: "css", code: `@import "tailwindcss";\n@import "tw-animate-css";\n@import "${pkg}/styles/tokens.css";\n@source "../node_modules/${pkg}/src";` },
    "next-github": { lang: "ts", code: `// next.config.ts\nexport default {\n  transpilePackages: ["${pkg}"],\n};` },
    fonts: {
      lang: "html",
      code: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400..700&family=Unbounded:wght@${lib === "ui" ? "600" : "400..600"}&display=swap" />`,
    },
    "fonts-next": {
      lang: "tsx",
      code: `import { Onest, Unbounded } from "next/font/google";\n\nconst text = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-ui" });\nconst title = Unbounded({ subsets: ["latin", "cyrillic"], variable: "--font-title" });\n\n<html className={\`\${text.variable} \${title.variable}\`}>`,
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
          ? `:root {\n  --brand: #0a7d57;\n  --brand-hover: #086847;\n  --brand-foreground: #ffffff;\n  --brand-soft: #d6f0e4;\n  --brand-soft-foreground: #087050;\n}`
          : `:root {\n  --brand: #0a7d57;\n  --brand-hover: #086847;\n  --brand-strong: #087050;\n  --brand-deep: #064d37;\n}`,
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
