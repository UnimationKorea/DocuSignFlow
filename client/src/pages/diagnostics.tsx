import { useQuery } from "@tanstack/react-query";
import { DiagnosticsChart } from "@/components/diagnostics-chart";
import { ResourceManifestViewer } from "@/components/resource-manifest-viewer";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { ResourceManifest } from "@shared/schema";

interface DiagnosticsData {
  templateId: string;
  templateName: string;
  errorRate: number;
  avgLoadTime: number;
  dropoutRate: number;
}

export default function Diagnostics() {
  const { data: diagnostics, isLoading: diagLoading } = useQuery<DiagnosticsData[]>({
    queryKey: ["/api/diagnostics"],
  });

  const { data: manifest, isLoading: manifestLoading, refetch } = useQuery<ResourceManifest>({
    queryKey: ["/api/manifest"],
  });

  const handleInvalidateCache = async () => {
    try {
      await apiRequest("POST", "/api/cache/invalidate", {});
      queryClient.invalidateQueries({ queryKey: ["/api/manifest"] });
    } catch (error) {
      console.error("Failed to invalidate cache:", error);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Diagnostics</h1>
        <p className="text-muted-foreground">
          Monitor template performance and resource management
        </p>
      </div>

      {(diagLoading || manifestLoading) ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading diagnostics...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {diagnostics && diagnostics.length > 0 && (
            <DiagnosticsChart data={diagnostics} />
          )}
          {manifest && (
            <ResourceManifestViewer
              manifest={manifest}
              onRefresh={() => refetch()}
              onInvalidateCache={handleInvalidateCache}
            />
          )}
        </div>
      )}
    </div>
  );
}
