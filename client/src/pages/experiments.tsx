import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ExperimentPanel } from "@/components/experiment-panel";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/empty-state";
import { Plus } from "lucide-react";
import type { Experiment } from "@shared/schema";

export default function Experiments() {
  const { data: experiments, isLoading } = useQuery<Experiment[]>({
    queryKey: ["/api/experiments"],
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ id, enabled }: { id: string; enabled: boolean }) => {
      return apiRequest("PATCH", `/api/experiments/${id}`, {
        enabled: enabled ? 1 : 0,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/experiments"] });
    },
  });

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Experiments</h1>
          <p className="text-muted-foreground">
            A/B test different variations to optimize learning outcomes
          </p>
        </div>
        <Button data-testid="button-create-experiment">
          <Plus className="h-4 w-4 mr-2" />
          New Experiment
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading experiments...
        </div>
      ) : !experiments || experiments.length === 0 ? (
        <EmptyState
          title="No Experiments Yet"
          description="Create your first A/B test to optimize your activities"
          actionLabel="Create Experiment"
          onAction={() => console.log("Create experiment")}
        />
      ) : (
        <div className="space-y-6">
          {experiments.map((experiment) => (
            <ExperimentPanel
              key={experiment.id}
              experiment={{
                ...experiment,
                enabled: experiment.enabled === 1,
                confidence: experiment.confidence || undefined,
                variants: experiment.variants as any,
              }}
              onToggle={(enabled) => {
                toggleMutation.mutate({ id: experiment.id, enabled });
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
