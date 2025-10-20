import { ResourceManifestViewer } from "../resource-manifest-viewer";

export default function ResourceManifestViewerExample() {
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
      {
        id: "instructions",
        type: "text" as const,
        fileId: "3ghi789rst",
        url: "https://example.com/text.json",
        language: "en",
        revision: "v1",
      },
    ],
  };

  return (
    <div className="p-6 max-w-3xl">
      <ResourceManifestViewer
        manifest={mockManifest}
        onRefresh={() => console.log("Refresh clicked")}
        onInvalidateCache={() => console.log("Cache invalidation clicked")}
      />
    </div>
  );
}
