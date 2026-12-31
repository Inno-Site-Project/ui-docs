import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";

/* В разработке страницы собираются по запросу теми же функциями, что и при выпуске. */
const pages: Plugin = {
  name: "docs-pages",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const { pathname } = new URL(req.url ?? "/", "http://x");
      if (!/^\/ui-docs\/(ru|en)\//.test(pathname)) return next();
      try {
        const site = await server.ssrLoadModule("/src/server.tsx");
        const { fill, pageData } = await import("./scripts/page-data.mjs" as string);
        const route = site.routes.find((r: object) => site.url(r) === pathname) ?? { kind: "missing", lang: "ru" };
        const data = pageData(route, site);
        const html = fill(readFileSync("index.html", "utf8"), { html: site.render(route, data), data, route, title: site.titleOf(route), description: site.descriptionOf(route), alternates: [], origin: "" });
        res.setHeader("content-type", "text/html").end(await server.transformIndexHtml(pathname, html));
      } catch (e) {
        next(e);
      }
    });
  },
};

export default defineConfig(({ isSsrBuild }) => ({
  base: "/ui-docs/",
  plugins: [react(), tailwindcss(), pages],
  ssr: { noExternal: [/^@innomart\//] },
  build: {
    chunkSizeWarningLimit: 900,
    ...(isSsrBuild ? { copyPublicDir: false } : { rolldownOptions: { input: { site: "index.html", ui: "preview/ui/index.html", corporate: "preview/corporate-ui/index.html" } } }),
  },
}));
