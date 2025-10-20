import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ProgressRing } from "./progress-ring";
import { Badge } from "@/components/ui/badge";

interface Experiment {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  confidence?: number;
  variants: Array<{
    name: string;
    traffic: number;
  }>;
}

interface ExperimentPanelProps {
  experiment: Experiment;
  onToggle?: (enabled: boolean) => void;
}

export function ExperimentPanel({ experiment, onToggle }: ExperimentPanelProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle className="text-lg">{experiment.name}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {experiment.description}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {experiment.confidence !== undefined && (
              <ProgressRing progress={experiment.confidence} size={48} strokeWidth={6} />
            )}
            <div className="flex items-center gap-2">
              <Switch
                checked={experiment.enabled}
                onCheckedChange={onToggle}
                data-testid={`switch-experiment-${experiment.id}`}
              />
              <Label className="text-sm">
                {experiment.enabled ? "Enabled" : "Disabled"}
              </Label>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <p className="text-sm font-medium mb-3">Traffic Distribution</p>
          {experiment.variants.map((variant, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
            >
              <span className="text-sm font-medium">{variant.name}</span>
              <Badge variant="secondary">{variant.traffic}%</Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
