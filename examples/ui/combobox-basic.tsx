import * as React from "react";
import { Combobox } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [bank, setBank] = React.useState("");
  return (
    <Combobox
      className="max-w-md"
      value={bank}
      onChange={setBank}
      placeholder={t("Выберите склад", "Choose a warehouse")}
      options={[
        { value: "t1", label: t("Ташкент, Чиланзар", "Tashkent, Chilanzar"), hint: "T1" },
        { value: "t2", label: t("Ташкент, Сергели", "Tashkent, Sergeli"), hint: "T2" },
        { value: "s1", label: t("Самарканд", "Samarkand"), hint: "S1" },
        { value: "b1", label: t("Бухара", "Bukhara"), hint: "B1", disabled: true },
      ]}
    />
  );
}
