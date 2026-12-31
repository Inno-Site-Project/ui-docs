import { Checkbox, Radio, RadioGroup, Switch } from "@innomart/corporate-ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="grid gap-5">
      <Checkbox defaultChecked>{t("Согласен на обработку данных", "I agree to data processing")}</Checkbox>
      <RadioGroup defaultValue="call" aria-label={t("Как ответить", "How to reply")}>
        <Radio value="call">{t("Позвонить", "Call me")}</Radio>
        <Radio value="text">{t("Написать", "Text me")}</Radio>
      </RadioGroup>
      <Switch defaultChecked>{t("Получать новости", "Send me news")}</Switch>
    </div>
  );
}
