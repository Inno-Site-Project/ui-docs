import * as React from "react";
import { Pagination } from "@innomart/ui";

export default function Example() {
  const [page, setPage] = React.useState(4);
  return <Pagination page={page} total={20} onPage={setPage} />;
}
