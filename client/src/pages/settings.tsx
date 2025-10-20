import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export default function Settings() {
  return (
    <div className="p-8 space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Configure platform settings and preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Google Drive Integration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="folder-id">Resource Folder ID</Label>
            <Input
              id="folder-id"
              placeholder="Enter Google Drive folder ID"
              data-testid="input-folder-id"
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="auto-sync">Auto-sync resources</Label>
            <Switch id="auto-sync" data-testid="switch-auto-sync" />
          </div>
          <Button data-testid="button-save-drive-settings">
            Save Drive Settings
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Resource Caching</Label>
              <p className="text-sm text-muted-foreground">
                Cache resources for faster loading
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-caching" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label>Lazy Loading</Label>
              <p className="text-sm text-muted-foreground">
                Load templates on demand
              </p>
            </div>
            <Switch defaultChecked data-testid="switch-lazy-load" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Sandbox Mode</Label>
              <p className="text-sm text-muted-foreground">
                Isolate templates in sandboxed iframes
              </p>
            </div>
            <Switch defaultChecked disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="csp-domains">CSP Allowed Domains</Label>
            <Input
              id="csp-domains"
              placeholder="example.com, cdn.example.com"
              data-testid="input-csp-domains"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
