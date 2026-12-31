import * as React from "react";
import { LanguageSwitcher } from "@innomart/ui";

export default function Example() {
  const [lang, setLang] = React.useState("uz");
  return (
    <LanguageSwitcher
      current={lang}
      onSelect={setLang}
      languages={[
        { code: "uz", name: "Oʻzbekcha" },
        { code: "ru", name: "Русский" },
        { code: "en", name: "English" },
      ]}
    />
  );
}
