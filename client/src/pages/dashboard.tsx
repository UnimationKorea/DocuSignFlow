import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Users, Target, TrendingUp } from "lucide-react";

//todo: remove mock functionality
const stats = [
  {
    title: "Active Templates",
    value: "12",
    change: "+2 this month",
    icon: Activity,
  },
  {
    title: "Total Activities",
    value: "48",
    change: "+8 this week",
    icon: Target,
  },
  {
    title: "Active Users",
    value: "1,234",
    change: "+15% growth",
    icon: Users,
  },
  {
    title: "Avg Completion",
    value: "87%",
    change: "+3% improvement",
    icon: TrendingUp,
  },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor your platform performance and activity metrics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { template: "Math Quiz", action: "deployed", time: "2 hours ago" },
                { template: "Reading Comp", action: "updated", time: "5 hours ago" },
                { template: "Science Lab", action: "created", time: "1 day ago" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="font-medium">{item.template}</p>
                    <p className="text-sm text-muted-foreground capitalize">{item.action}</p>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { metric: "API Response Time", value: "124ms", status: "good" },
                { metric: "Cache Hit Rate", value: "94%", status: "good" },
                { metric: "Error Rate", value: "0.2%", status: "good" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <p className="font-medium">{item.metric}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{item.value}</span>
                    <div className="h-2 w-2 rounded-full bg-chart-2"></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
