import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ActivityCard } from "@/components/activity-card";
import { CreateActivityDialog } from "@/components/create-activity-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/empty-state";
import { Plus, Search } from "lucide-react";
import type { Activity } from "@shared/schema";

export default function Activities() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const { data: activities, isLoading } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const filteredActivities = activities?.filter((activity) =>
    activity.title.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Activities</h1>
          <p className="text-muted-foreground">
            Manage and deploy learning activities
          </p>
        </div>
        <CreateActivityDialog>
          <Button data-testid="button-create-activity">
            <Plus className="h-4 w-4 mr-2" />
            Create Activity
          </Button>
        </CreateActivityDialog>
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

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading activities...
        </div>
      ) : filteredActivities.length === 0 ? (
        <CreateActivityDialog>
          <EmptyState
            title="No Activities Found"
            description={searchQuery ? "Try a different search term" : "Get started by creating your first learning activity"}
            actionLabel={!searchQuery ? "Create Activity" : undefined}
          />
        </CreateActivityDialog>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              id={activity.id}
              title={activity.title}
              thumbnail={activity.thumbnail || "/placeholder.png"}
              difficulty={activity.difficulty as any}
              duration={activity.duration}
              onClick={() => setLocation(`/activities/${activity.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
