import { Card, CallbackForm, CardBody } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Card className="max-w-md">
      <CardBody>
        <CallbackForm
          title={t("Перезвоним за час", "We call back within an hour")}
          onSubmit={async (data) => {
            await new Promise((done) => setTimeout(done, 800));
            console.log(data);
          }}
        />
      </CardBody>
    </Card>
  );
}
