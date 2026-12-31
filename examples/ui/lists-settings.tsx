import { Button, Card, CardBody, SettingRow, Switch } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Card className="max-w-lg">
      <CardBody className="py-3">
        <SettingRow title={t("Уведомления в Telegram", "Telegram notifications")} description={t("О новых заказах", "About new orders")}>
          <Switch defaultChecked aria-label={t("Уведомления в Telegram", "Telegram notifications")} />
        </SettingRow>
        <SettingRow title={t("Пароль", "Password")} description={t("Меняли в марте", "Changed in March")}>
          <Button size="sm" variant="outline">{t("Сменить", "Change")}</Button>
        </SettingRow>
      </CardBody>
    </Card>
  );
}
