import { Street, Tiles, Waves } from "@innomart/ui";

export default function Example() {
  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-2xl bg-(--iu-card)">
        <Street className="h-[150px]" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="h-[160px] overflow-hidden rounded-2xl bg-[#17171a]">
          <Tiles tone="dark" />
        </div>
        <div className="h-[160px] overflow-hidden rounded-2xl bg-[#ffe6d5]">
          <Waves tone="peach" />
        </div>
      </div>
    </div>
  );
}
