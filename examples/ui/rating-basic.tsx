import * as React from "react";
import { Rating } from "@innomart/ui";

export default function Example() {
  const [value, setValue] = React.useState(4);
  return (
    <div className="grid gap-3">
      <Rating value={5} />
      <Rating value={value} onChange={setValue} />
    </div>
  );
}
