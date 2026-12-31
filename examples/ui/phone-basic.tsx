import * as React from "react";
import { Field, isUzPhone, PhoneInput } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  const [phone, setPhone] = React.useState("");
  return (
    <Field label={t("Телефон", "Phone")} hint={isUzPhone(phone) ? t("Номер полный", "The number is complete") : t("Девять цифр после +998", "Nine digits after +998")} className="max-w-md">
      <PhoneInput value={phone} onChange={setPhone} aria-label={t("Телефон", "Phone")} />
    </Field>
  );
}
