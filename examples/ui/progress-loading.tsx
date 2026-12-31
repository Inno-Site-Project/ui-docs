import { Card, CardBody, Skeleton, Spinner } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid max-w-md gap-4">
      <Spinner label={t("Загружаем", "Loading")} />
      <Card>
        <CardBody className="grid gap-3">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-1/2" />
        </CardBody>
      </Card>
    </div>
  );
}
