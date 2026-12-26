import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CAPABILITY_DOMAINS } from "@/data/capabilities";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Capabilities",
  description: "Verified capabilities across computer use, Screen Dive, workflows, memory, and backups.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <RouteScaffold
      eyebrow="Capabilities"
      title="Tools, visual interaction, and workflows."
      description="Every SPARK 2.0 capability is labeled explicitly as Available, Experimental, In Development, or Planned."
      status="available"
      plannedSections={[
        "Screen Dive interactive showcase",
        "Computer use (cua-driver) matrix",
        "Workflow dry-run & debugger preview",
        "Workspace diff & rollback walkthrough",
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CAPABILITY_DOMAINS.map((domain) => (
          <SpotlightCard key={domain.id}>
            <StatusBadge status={domain.status} />
            <h2 className="mt-4 text-lg font-medium text-[#f5f5f7]">
              {domain.title}
            </h2>
            <p className="mt-2 text-sm text-[#a1a1ad]">{domain.summary}</p>
          </SpotlightCard>
        ))}
      </div>
    </RouteScaffold>
  );
}
