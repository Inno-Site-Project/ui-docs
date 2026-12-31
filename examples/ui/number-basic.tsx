import * as React from "react";
import { NumberInput } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [count, setCount] = React.useState<number | null>(2);
  return <NumberInput value={count} onChange={setCount} min={1} max={99} aria-label={t("Количество", "Quantity")} />;
}
