import * as React from "react";
import { Header, LanguagePanel, ThemeMenu, type ThemeChoice } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  const [theme, setTheme] = React.useState<ThemeChoice>("light");
  return (
    <Header
      logo={t("Компания", "Company")}
      nav={[
        {
          label: t("Решения", "Solutions"),
          description: t("Что мы делаем для бизнеса", "What we do for business"),
          children: [
            { label: t("Оборудование", "Equipment"), href: "#equipment", description: t("Поставка и установка", "Supply and installation") },
            { label: t("Сервис", "Service"), href: "#service", description: t("Обслуживание по договору", "Maintenance contracts") },
          ],
        },
        { label: t("Новости", "News"), href: "#news" },
      ]}
      tools={
        <>
          <ThemeMenu value={theme} onChange={setTheme} />
          <LanguagePanel
            value="ru"
            languages={[
              { code: "ru", label: "Русский", href: "#ru" },
              { code: "uz", label: "Oʻzbekcha", href: "#uz" },
              { code: "en", label: "English", href: "#en" },
            ]}
          />
        </>
      }
      action={{ label: t("Связаться", "Contact us"), href: "#form" }}
    />
  );
}
