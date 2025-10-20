import { ExperimentPanel } from "../experiment-panel";

export default function ExperimentPanelExample() {
  const mockExperiment = {
    id: "exp-001",
    name: "Button Color Variation",
    description: "Testing different button colors for improved engagement",
    enabled: true,
    confidence: 85,
    variants: [
      { name: "Control (Blue)", traffic: 50 },
      { name: "Variant A (Green)", traffic: 50 },
    ],
  };

  return (
    <div className="p-6 max-w-2xl">
      <ExperimentPanel
        experiment={mockExperiment}
        onToggle={(enabled) => console.log("Experiment toggled:", enabled)}
      />
    </div>
  );
}
