import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";

interface TemplateSandboxProps {
  templateUrl: string;
  data?: any;
  onEvent?: (event: any) => void;
  className?: string;
}

export function TemplateSandbox({
  templateUrl,
  data,
  onEvent,
  className,
}: TemplateSandboxProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin - only accept messages from same origin
      if (event.origin !== window.location.origin) {
        console.warn("Rejected message from untrusted origin:", event.origin);
        return;
      }

      if (event.source !== iframeRef.current?.contentWindow) return;

      const { type, payload } = event.data;

      switch (type) {
        case "template:ready":
          setLoading(false);
          setError(null);
          if (iframeRef.current?.contentWindow) {
            iframeRef.current.contentWindow.postMessage(
              { type: "core:init", payload: data },
              window.location.origin
            );
          }
          break;
        case "template:error":
          setError(payload.message);
          setLoading(false);
          break;
        case "template:event":
          onEvent?.(payload);
          break;
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [data, onEvent]);

  const handleLoad = () => {
    console.log("Template iframe loaded");
  };

  const handleError = () => {
    setError("Failed to load template");
    setLoading(false);
  };

  return (
    <Card className={`relative overflow-hidden ${className || ""}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}
      {error && (
        <Alert variant="destructive" className="m-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <iframe
        ref={iframeRef}
        src={templateUrl}
        sandbox="allow-scripts allow-same-origin"
        onLoad={handleLoad}
        onError={handleError}
        className="w-full h-full border-0"
        title="Activity Template"
        data-testid="iframe-template-sandbox"
      />
    </Card>
  );
}
