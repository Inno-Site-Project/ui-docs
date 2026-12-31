import { Art, ProductScene } from "@innomart/ui";

export default function Example() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <div className="rounded-2xl bg-(--iu-card) p-6">
        <Art kind="empty" />
      </div>
      <div className="rounded-2xl bg-(--iu-card) p-6">
        <Art kind="404" />
      </div>
      <div className="overflow-hidden rounded-2xl bg-[#fe6703]">
        <ProductScene product="site" />
      </div>
    </div>
  );
}
