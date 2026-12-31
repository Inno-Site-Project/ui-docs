import * as React from "react";
import type { Text } from "../content/types";
import { pick, type Lang } from "./routes";

export const LangContext = React.createContext<Lang>("ru");
export const useLang = () => React.useContext(LangContext);
/** const say = useSay(); say(["Да", "Yes"]) */
export function useSay() {
  const lang = useLang();
  return (text: Text) => pick(lang, text);
}
