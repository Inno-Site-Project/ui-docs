import { Button, Card, CardBody, CardFooter, CardHeader, Progress } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Card className="max-w-lg">
      <CardHeader title={t("Место на диске", "Storage")} description={t("Фото и файлы сайта", "Site photos and files")} action={<Button size="sm" variant="outline">{t("Очистить", "Clean up")}</Button>} />
      <CardBody>
        <Progress value={66} />
      </CardBody>
      <CardFooter>
        <span className="text-(--iu-muted-foreground)">{t("Занято 6,6 из 10 ГБ", "6.6 of 10 GB used")}</span>
      </CardFooter>
    </Card>
  );
}
