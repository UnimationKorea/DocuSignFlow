import { ProgressRing } from "../progress-ring";

export default function ProgressRingExample() {
  return (
    <div className="p-6 flex gap-6">
      <ProgressRing progress={25} />
      <ProgressRing progress={50} />
      <ProgressRing progress={75} />
      <ProgressRing progress={100} />
    </div>
  );
}
