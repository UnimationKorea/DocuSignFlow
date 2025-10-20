import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface DiagnosticsData {
  templateId: string;
  templateName: string;
  errorRate: number;
  avgLoadTime: number;
  dropoutRate: number;
}

interface DiagnosticsChartProps {
  data: DiagnosticsData[];
}

export function DiagnosticsChart({ data }: DiagnosticsChartProps) {
  const getStatusColor = (errorRate: number) => {
    if (errorRate < 1) return "bg-chart-2 text-white";
    if (errorRate < 5) return "bg-chart-4 text-white";
    return "bg-destructive text-destructive-foreground";
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Template Diagnostics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {data.map((template) => (
            <div
              key={template.templateId}
              className="p-4 border rounded-lg hover-elevate"
              data-testid={`diagnostic-${template.templateId}`}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold">{template.templateName}</h4>
                <Badge className={getStatusColor(template.errorRate)}>
                  {template.errorRate}% errors
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Avg Load Time</p>
                  <p className="font-medium">{template.avgLoadTime}ms</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Dropout Rate</p>
                  <p className="font-medium">{template.dropoutRate}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Error Rate</p>
                  <p className="font-medium">{template.errorRate}%</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
