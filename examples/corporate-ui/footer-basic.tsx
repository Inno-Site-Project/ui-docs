import { Mail, MapPin, Phone } from "lucide-react";
import { Footer } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <Footer
      logo={t("Компания", "Company")}
      slogan={t("Оборудование и сервис для бизнеса", "Equipment and service for business")}
      contacts={[
        { icon: <Phone />, label: "+998 00 000 00 00", href: "tel:+998000000000" },
        { icon: <Mail />, label: "info@example.com", href: "mailto:info@example.com" },
        { icon: <MapPin />, label: t("Ташкент, улица Примерная, 1", "1 Sample street, Tashkent") },
      ]}
      columns={[
        { title: t("Решения", "Solutions"), links: [{ label: t("Оборудование", "Equipment"), href: "#equipment" }, { label: t("Сервис", "Service"), href: "#service" }] },
        { title: t("Компания", "Company"), links: [{ label: t("О нас", "About us"), href: "#about" }, { label: t("Новости", "News"), href: "#news" }] },
      ]}
      note={t("© 2026 Компания", "© 2026 Company")}
      links={[{ label: t("Конфиденциальность", "Privacy"), href: "#privacy" }]}
    />
  );
}
