import { EmptyState } from "../empty-state";

export default function EmptyStateExample() {
  return (
    <div className="p-6">
      <EmptyState
        title="No Activities Yet"
        description="Get started by creating your first learning activity. Templates are ready to help you build engaging content."
        actionLabel="Create Activity"
        onAction={() => console.log("Create activity clicked")}
      />
    </div>
  );
}
