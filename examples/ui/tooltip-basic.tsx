import { Archive } from "lucide-react";
import { Button, Tooltip, TooltipProvider } from "@innomart/ui";
import { t } from "#docs";

export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip content={t("В архив", "Archive")} side="right">
        <Button variant="outline" size="icon" aria-label={t("В архив", "Archive")}>
          <Archive />
        </Button>
      </Tooltip>
    </TooltipProvider>
  );
}
