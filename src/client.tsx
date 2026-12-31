import { hydrateRoot } from "react-dom/client";
import "./site.css";
import { App } from "./site/App";

const { route, data } = JSON.parse(document.getElementById("page")!.textContent!);
hydrateRoot(document.getElementById("app")!, <App route={route} data={data} />);
