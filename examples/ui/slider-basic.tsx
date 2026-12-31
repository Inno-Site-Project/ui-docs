import * as React from "react";
import { Slider } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [price, setPrice] = React.useState([200, 700]);
  return (
    <div className="grid max-w-md gap-3">
      <Slider value={price} onValueChange={setPrice} min={0} max={1000} step={50} aria-label={t("Цена", "Price")} />
      <p className="text-sm text-(--iu-muted-foreground)">{t("Цена, тыс. сум", "Price, thousand UZS")}: {price.join(" – ")}</p>
    </div>
  );
}
