import * as React from "react";
import { Calendar } from "@innomart/ui";

export default function Example() {
  const [day, setDay] = React.useState("2026-12-20");
  return <Calendar value={day} onChange={setDay} className="rounded-2xl bg-(--iu-card)" />;
}
