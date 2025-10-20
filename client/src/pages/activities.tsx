import { useState } from "react";
import { ActivityCard } from "@/components/activity-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import activityThumb from "@assets/generated_images/Sample_activity_thumbnail_f07320e2.png";

//todo: remove mock functionality
const mockActivities = [
  {
    id: "1",
    title: "Interactive Math Challenge",
    thumbnail: activityThumb,
    difficulty: "medium" as const,
    duration: 15,
    completionRate: 75,
  },
  {
    id: "2",
    title: "Reading Comprehension Adventure",
    thumbnail: activityThumb,
    difficulty: "easy" as const,
    duration: 20,
    completionRate: 92,
  },
  {
    id: "3",
    title: "Advanced Science Experiment",
    thumbnail: activityThumb,
    difficulty: "hard" as const,
    duration: 30,
    completionRate: 58,
  },
];

export default function Activities() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredActivities = mockActivities.filter((activity) =>
    activity.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Activities</h1>
          <p className="text-muted-foreground">
            Manage and deploy learning activities
          </p>
        </div>
        <Button data-testid="button-create-activity">
          <Plus className="h-4 w-4 mr-2" />
          Create Activity
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search activities..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
          data-testid="input-search-activities"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity) => (
          <ActivityCard
            key={activity.id}
            {...activity}
            onClick={() => console.log("Activity clicked:", activity.id)}
          />
        ))}
      </div>
    </div>
  );
}
