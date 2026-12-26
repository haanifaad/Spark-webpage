import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security",
  description: "Local-first storage model, explicit consent boundaries, and honest security disclosures for SPARK 2.0.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <RouteScaffold
      eyebrow="Security"
      title="Explicit permissions. Local-first ownership."
      description="SPARK 2.0 keeps workspaces, SQLite history, and browser profiles on your machine, requires explicit first-launch consent, isolates Screen Dive as a user-only bridge, and transparently discloses unsigned build limitations."
      status="available"
      plannedSections={[
        "Threat model & agent execution warning",
        "Local data & SQLite storage boundaries",
        "Encrypted .sparkbackup format specification",
        "Responsible disclosure & signing roadmap",
      ]}
    />
  );
}
