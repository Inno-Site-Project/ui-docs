import { UiLocaleProvider, ToastProvider } from "@innomart/corporate-ui";
import "./corporate-ui.css";
import { lang, start } from "./start";

start(import.meta.glob("../../examples/corporate-ui/*.tsx"), (example) => (
  <UiLocaleProvider locale={lang}>
    <ToastProvider>{example}</ToastProvider>
  </UiLocaleProvider>
));
