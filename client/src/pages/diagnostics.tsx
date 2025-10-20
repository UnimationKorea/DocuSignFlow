import { DiagnosticsChart } from "@/components/diagnostics-chart";
import { ResourceManifestViewer } from "@/components/resource-manifest-viewer";

//todo: remove mock functionality
const diagnosticsData = [
  {
    templateId: "t1",
    templateName: "Math Quiz Template",
    errorRate: 0.5,
    avgLoadTime: 320,
    dropoutRate: 5.2,
  },
  {
    templateId: "t2",
    templateName: "Reading Comprehension",
    errorRate: 2.1,
    avgLoadTime: 450,
    dropoutRate: 8.7,
  },
  {
    templateId: "t3",
    templateName: "Science Experiment",
    errorRate: 6.3,
    avgLoadTime: 890,
    dropoutRate: 15.4,
  },
];

const mockManifest = {
  version: "1.2.3",
  resources: [
    {
      id: "hero_image",
      type: "image" as const,
      fileId: "1abc123xyz",
      url: "https://example.com/image.png",
      revision: "v1",
    },
    {
      id: "welcome_audio",
      type: "audio" as const,
      fileId: "2def456uvw",
      url: "https://example.com/audio.mp3",
      language: "en",
      revision: "v2",
    },
  ],
};

export default function Diagnostics() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Diagnostics</h1>
        <p className="text-muted-foreground">
          Monitor template performance and resource management
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DiagnosticsChart data={diagnosticsData} />
        <ResourceManifestViewer
          manifest={mockManifest}
          onRefresh={() => console.log("Refresh manifest")}
          onInvalidateCache={() => console.log("Invalidate cache")}
        />
      </div>
    </div>
  );
}
