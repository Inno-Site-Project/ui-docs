import { Progress } from "@innomart/ui";

export default function Example() {
  return (
    <div className="grid max-w-md gap-4">
      <Progress value={40} />
      <Progress value={85} />
      <Progress value={97} />
      <Progress value={60} tone="success" />
    </div>
  );
}
