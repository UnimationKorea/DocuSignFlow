import { DiagnosticsChart } from "../diagnostics-chart";

export default function DiagnosticsChartExample() {
  const mockData = [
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

  return (
    <div className="p-6 max-w-3xl">
      <DiagnosticsChart data={mockData} />
    </div>
  );
}
