import { Avatar, AvatarGroup } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <Avatar name={t("Алишер Каримов", "Alisher Karimov")} size={48} />
      <Avatar name={t("Мадина", "Madina")} size={48} square single />
      <AvatarGroup
        max={3}
        size={40}
        people={[
          { name: t("Алишер Каримов", "Alisher Karimov") },
          { name: t("Мадина Юсупова", "Madina Yusupova") },
          { name: t("Тимур Рашидов", "Timur Rashidov") },
          { name: t("Нигора Азизова", "Nigora Azizova") },
          { name: t("Олег Ким", "Oleg Kim") },
        ]}
      />
    </div>
  );
}
