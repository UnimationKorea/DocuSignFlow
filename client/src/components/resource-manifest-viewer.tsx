import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, ExternalLink } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ResourceManifest {
  version: string;
  resources: Array<{
    id: string;
    type: "image" | "audio" | "text";
    fileId: string;
    url: string;
    language?: string;
    revision: string;
  }>;
}

interface ResourceManifestViewerProps {
  manifest: ResourceManifest;
  onRefresh?: () => void;
  onInvalidateCache?: () => void;
}

export function ResourceManifestViewer({
  manifest,
  onRefresh,
  onInvalidateCache,
}: ResourceManifestViewerProps) {
  const typeColors = {
    image: "bg-chart-1 text-white",
    audio: "bg-chart-2 text-white",
    text: "bg-chart-3 text-white",
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Resource Manifest</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Version: {manifest.version}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              data-testid="button-refresh-manifest"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onInvalidateCache}
              data-testid="button-invalidate-cache"
            >
              Clear Cache
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-4">
            {manifest.resources.map((resource) => (
              <div
                key={resource.id}
                className="flex items-start justify-between p-4 border rounded-lg hover-elevate"
                data-testid={`resource-${resource.id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={typeColors[resource.type]}>
                      {resource.type}
                    </Badge>
                    <span className="font-mono text-sm">{resource.id}</span>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>File ID: {resource.fileId}</p>
                    <p>Revision: {resource.revision}</p>
                    {resource.language && <p>Language: {resource.language}</p>}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => window.open(resource.url, "_blank")}
                  data-testid={`button-open-${resource.id}`}
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
