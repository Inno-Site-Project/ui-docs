import * as React from "react";
import { LayoutGrid, List } from "lucide-react";
import { Segmented } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [view, setView] = React.useState<"grid" | "list">("grid");
  return (
    <Segmented
      value={view}
      onChange={setView}
      options={[
        { value: "grid", label: t("Плитка", "Grid"), icon: <LayoutGrid /> },
        { value: "list", label: t("Список", "List"), icon: <List /> },
      ]}
    />
  );
}
