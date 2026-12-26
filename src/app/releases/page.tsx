import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { LATEST_RELEASE } from "@/data/releases";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Releases",
  description: "Verified release notes, checksums, and platform compatibility matrix for SPARK 2.0.",
  path: "/releases",
});

export default function ReleasesPage() {
  return (
    <RouteScaffold
      eyebrow="Releases"
      title={`Release archive starting at ${LATEST_RELEASE.tag}.`}
      description={`SPARK 2.0 (${LATEST_RELEASE.tag}) currently publishes ${LATEST_RELEASE.verifiedCount} verified release assets including installers, extensions, web bundles, Docker image, and SHA-256 checksums.`}
      status="available"
      plannedSections={[
        "Structured changelog timeline",
        "Git commit & CI run traceability",
        "Signing status evolution tracker",
        "Full SHA256SUMS.txt viewer",
      ]}
    />
  );
}
