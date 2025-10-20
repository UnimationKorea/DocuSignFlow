import { ActivityCard } from "../activity-card";
import activityThumb from "@assets/generated_images/Sample_activity_thumbnail_f07320e2.png";

export default function ActivityCardExample() {
  return (
    <div className="p-6 max-w-sm">
      <ActivityCard
        id="1"
        title="Interactive Math Challenge"
        thumbnail={activityThumb}
        difficulty="medium"
        duration={15}
        completionRate={75}
        onClick={() => console.log("Activity card clicked")}
      />
    </div>
  );
}
