import { Badge, Card, CardHeader, CardLink, CardList, CardRow, Tile, Two } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Card className="max-w-lg">
      <CardHeader title={t("Сайты", "Sites")} action={<CardLink href="#all">{t("Все", "All")}</CardLink>} />
      <CardList>
        <CardRow href="#cafe">
          <Two className="flex-1" lead={<Tile name={t("Кофейня", "Coffee")} />} title={t("Кофейня", "Coffee shop")} sub="cafe.on-inno.site" />
          <Badge tone="success">{t("Открыт", "Live")}</Badge>
        </CardRow>
        <CardRow href="#school">
          <Two className="flex-1" lead={<Tile name={t("Школа", "School")} />} title={t("Школа танцев", "Dance school")} sub="dance.on-inno.site" />
          <Badge>{t("Черновик", "Draft")}</Badge>
        </CardRow>
      </CardList>
    </Card>
  );
}
