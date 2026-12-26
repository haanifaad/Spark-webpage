import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Docs",
  description: "Architecture, installation, self-hosting, and developer guides for SPARK 2.0.",
  path: "/docs",
});

export default function DocsPage() {
  return (
    <RouteScaffold
      eyebrow="Documentation"
      title="Architecture, setup, and guides."
      description="Central documentation portal covering local-first installation, Electron/SolidJS architecture, Screen Dive integration, self-hosted Docker deployment, and release workflows."
      status="in-development"
      plannedSections={[
        "Searchable MDX documentation layout",
        "Quickstart for Windows, macOS, Linux",
        "Self-hosted Docker & relay guide",
        "Screen Dive plugin SDK reference",
      ]}
    />
  );
}
