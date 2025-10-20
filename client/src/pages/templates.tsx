import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/empty-state";
import { UploadTemplateDialog } from "@/components/upload-template-dialog";
import { EditTemplateDialog } from "@/components/edit-template-dialog";
import { Code, Upload, ChevronLeft, ChevronRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Template } from "@shared/schema";

export default function Templates() {
  const { toast } = useToast();
  
  const { data: templates, isLoading } = useQuery<Template[]>({
    queryKey: ["/api/templates"],
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/templates/${id}`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/templates"] });
      toast({
        title: "성공",
        description: "템플릿이 업데이트되었습니다.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "오류",
        description: error.message || "템플릿 업데이트에 실패했습니다.",
        variant: "destructive",
      });
    },
  });

  const handleDeploy = (template: Template) => {
    if (template.status === "active") {
      toast({
        title: "알림",
        description: "이미 배포된 템플릿입니다.",
      });
      return;
    }
    updateMutation.mutate({ id: template.id, status: "active" });
  };

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Templates</h1>
          <p className="text-muted-foreground">
            Manage activity templates and versions
          </p>
        </div>
        <UploadTemplateDialog>
          <Button data-testid="button-upload-template">
            <Upload className="h-4 w-4 mr-2" />
            Upload Template
          </Button>
        </UploadTemplateDialog>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading templates...
        </div>
      ) : !templates || templates.length === 0 ? (
        <UploadTemplateDialog>
          <EmptyState
            title="No Templates Yet"
            description="Upload your first template to start building activities"
            actionLabel="Upload Template"
          />
        </UploadTemplateDialog>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <Card key={template.id} className="hover-elevate">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      data-testid={`button-prev-${template.id}`}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      data-testid={`button-next-${template.id}`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                  <Badge
                    variant={template.status === "active" ? "default" : "secondary"}
                    data-testid={`badge-status-${template.id}`}
                  >
                    {template.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Version {template.version}
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex gap-2">
                  <EditTemplateDialog template={template}>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      data-testid={`button-edit-${template.id}`}
                    >
                      Edit
                    </Button>
                  </EditTemplateDialog>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    data-testid={`button-deploy-${template.id}`}
                    onClick={() => handleDeploy(template)}
                    disabled={template.status === "active"}
                  >
                    {template.status === "active" ? "Deployed" : "Deploy"}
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
