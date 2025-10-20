import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/empty-state";
import { Code, Upload } from "lucide-react";
import type { Template } from "@shared/schema";

export default function Templates() {
  const { data: templates, isLoading } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Templates</h1>
          <p className="text-muted-foreground">
            Manage activity templates and versions
          </p>
        </div>
        <Button data-testid="button-upload-template">
          <Upload className="h-4 w-4 mr-2" />
          Upload Template
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading templates...
        </div>
      ) : !templates || templates.length === 0 ? (
        <EmptyState
          title="No Templates Yet"
          description="Upload your first template to start building activities"
          actionLabel="Upload Template"
          onAction={() => console.log("Upload template")}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} className="hover-elevate">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Code className="h-8 w-8 text-primary" />
                  <Badge
                    variant={template.status === "active" ? "default" : "secondary"}
                  >
                    {template.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg mb-2">{template.name}</CardTitle>
                <p className="text-sm text-muted-foreground mb-4">
                  Version {template.version}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    data-testid={`button-edit-${template.id}`}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    data-testid={`button-deploy-${template.id}`}
                  >
                    Deploy
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
