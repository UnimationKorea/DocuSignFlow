import { ExperimentPanel } from "@/components/experiment-panel";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

//todo: remove mock functionality
const experiments = [
  {
    id: "exp-001",
    name: "Button Color Variation",
    description: "Testing different button colors for improved engagement",
    enabled: true,
    confidence: 85,
    variants: [
      { name: "Control (Blue)", traffic: 50 },
      { name: "Variant A (Green)", traffic: 50 },
    ],
  },
  {
    id: "exp-002",
    name: "Hint Timing Optimization",
    description: "Testing different hint delay times to improve completion rates",
    enabled: false,
    confidence: 42,
    variants: [
      { name: "Control (5s)", traffic: 33 },
      { name: "Variant A (10s)", traffic: 33 },
      { name: "Variant B (15s)", traffic: 34 },
    ],
  },
];

export default function Experiments() {
  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between gap-4">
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

      <div className="space-y-6">
        {experiments.map((experiment) => (
          <ExperimentPanel
            key={experiment.id}
            experiment={experiment}
            onToggle={(enabled) =>
              console.log(`Experiment ${experiment.id} toggled:`, enabled)
            }
          />
        ))}
      </div>
    </div>
  );
}
