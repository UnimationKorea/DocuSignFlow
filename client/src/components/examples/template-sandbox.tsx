import { TemplateSandbox } from "../template-sandbox";

export default function TemplateSandboxExample() {
  return (
    <div className="p-6 h-96">
      <TemplateSandbox
        templateUrl="/templates/sample"
        data={{ question: "What is 2 + 2?", options: ["3", "4", "5"] }}
        onEvent={(event) => console.log("Template event:", event)}
        className="h-full"
      />
    </div>
  );
}
