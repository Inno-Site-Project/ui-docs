import { InputGroup, PasswordInput, SearchInput } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid max-w-md gap-4">
      <SearchInput placeholder={t("Найти заказ", "Find an order")} />
      <InputGroup prefix="https://" suffix=".on-inno.site" defaultValue="cafe" aria-label={t("Адрес сайта", "Site address")} />
      <PasswordInput defaultValue="secret-123" aria-label={t("Пароль", "Password")} />
    </div>
  );
}
