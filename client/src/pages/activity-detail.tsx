import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Clock, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TemplateSandbox } from "@/components/template-sandbox";

type Activity = {
  id: string;
  templateId: string;
  title: string;
  thumbnail: string | null;
  difficulty: "easy" | "medium" | "hard";
  duration: number;
  data: Record<string, any> | null;
};

type Template = {
  id: string;
  name: string;
  version: string;
  status: string;
  bundleUrl: string;
  contractVersion: string;
};

const difficultyColors = {
  easy: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
  medium: "bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20",
  hard: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
};

export default function ActivityDetail() {
  const params = useParams();
  const activityId = params.id;

  const { data: activity, isLoading: activityLoading } = useQuery<Activity>({
    queryKey: ["/api/activities", activityId],
    enabled: !!activityId,
  });

  const { data: template, isLoading: templateLoading } = useQuery<Template>({
    queryKey: ["/api/templates", activity?.templateId],
    enabled: !!activity?.templateId,
  });

  const isLoading = activityLoading || templateLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Loading activity...</p>
        </div>
      </div>
    );
  }

  if (!activity || !template) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              {!activity ? "Activity not found" : "Template not found"}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleTemplateEvent = (payload: any) => {
    console.log("Template event:", payload);
    // Handle template events (e.g., save progress, submit answers)
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b p-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/activities">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold" data-testid="text-activity-title">{activity.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Badge className={difficultyColors[activity.difficulty]} data-testid="badge-difficulty">
              {activity.difficulty}
            </Badge>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span data-testid="text-duration">{activity.duration} min</span>
            </div>
          </div>
        </div>
      </div>

      {/* Template Sandbox */}
      <div className="flex-1 overflow-hidden">
        <TemplateSandbox
          templateUrl={template.bundleUrl}
          data={activity.data || {}}
          onEvent={handleTemplateEvent}
        />
      </div>
    </div>
  );
}
