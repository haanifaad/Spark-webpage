import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Use Cases",
  description: "Real-world personal assistance, engineering, research, and automation workflows with SPARK 2.0.",
  path: "/use-cases",
});

export default function UseCasesPage() {
  return (
    <RouteScaffold
      eyebrow="Use Cases"
      title="Personal leverage across every workflow."
      description="From managing local repositories and running scheduled routines to visual desktop assistance with Screen Dive and cross-device remote continuity."
      status="in-development"
      plannedSections={[
        "Personal productivity & Smart Inbox triage",
        "Software engineering & turn-level rollback",
        "Visual desktop guidance with Screen Dive",
        "Self-hosted team channel workflows",
      ]}
    />
  );
}
