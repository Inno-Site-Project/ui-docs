import { UiLocaleProvider, ToastProvider, TooltipProvider } from "@innomart/ui";
import "./ui.css";
import { lang, start } from "./start";

start(import.meta.glob("../../examples/ui/*.tsx"), (example) => (
  <UiLocaleProvider locale={lang}>
    <TooltipProvider>
      <ToastProvider>{example}</ToastProvider>
    </TooltipProvider>
  </UiLocaleProvider>
));
