import { LiveStatus, StatusDot } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-3 text-sm">
      <LiveStatus on>{t("На связи", "Online")}</LiveStatus>
      <LiveStatus>{t("Не в сети", "Offline")}</LiveStatus>
      <span className="flex items-center gap-2">
        <StatusDot status="online" /> {t("Сервер работает", "The server is up")}
      </span>
      <span className="flex items-center gap-2">
        <StatusDot status="degraded" /> {t("Отвечает медленно", "Responding slowly")}
      </span>
    </div>
  );
}
