import { CodeBlock, CopyField } from "@innomart/ui";

export default function Example() {
  return (
    <div className="grid max-w-lg gap-4">
      <CodeBlock code="npm install @innomart/ui" />
      <CopyField value="cafe.on-inno.site" />
    </div>
  );
}
