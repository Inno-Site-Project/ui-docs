import { renderToString } from "react-dom/server";
import { App, type PageData } from "./site/App";
import type { Route } from "./site/routes";

export { nativeSnippets, snippets } from "./content/snippets";
export { nativeApi } from "./content/native";
export { platforms } from "./content/platforms";
export * from "./site/routes";
export const render = (route: Route, data: PageData) => renderToString(<App route={route} data={data} />);
