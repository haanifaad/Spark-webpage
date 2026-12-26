import { ArrowUpRight, Download } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  formatBytes,
  LATEST_RELEASE,
  VERIFIED_ARTIFACTS,
} from "@/data/releases";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Download",
  description: "Verified SPARK 2.0 (v2.0.0) installers, mobile testing builds, extensions, and SHA-256 checksums.",
  path: "/download",
});

export default function DownloadPage() {
  return (
    <RouteScaffold
      eyebrow={`Download · ${LATEST_RELEASE.tag}`}
      title="Verified SPARK 2.0 distributions."
      description={`All links below point directly to verified GitHub Release assets on ${LATEST_RELEASE.tag}. Unsigned desktop builds and mobile testing artifacts are explicitly labeled.`}
      status="available"
      plannedSections={[
        "OS auto-detection & primary download hero",
        "Interactive SHA-256 checksum verifier",
        "Gatekeeper & SmartScreen install guides",
        "Signing roadmap for macOS, Windows, Android & iOS",
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2">
        {VERIFIED_ARTIFACTS.map((artifact) => (
          <SpotlightCard key={artifact.id} className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#ff7a38]">
                  {artifact.platform} · {artifact.architecture}
                </span>
                <StatusBadge status={artifact.status} />
              </div>
              <h2 className="mt-2 font-mono text-sm font-medium text-[#f5f5f7]">
                {artifact.fileName}
              </h2>
              <p className="mt-1 text-xs text-[#a1a1ad]">
                {formatBytes(artifact.sizeBytes)} · {artifact.signingStatus}
              </p>
              <p className="mt-3 truncate font-mono text-[11px] text-[#6e6e7a]" title={artifact.sha256}>
                SHA-256: {artifact.sha256}
              </p>
            </div>
            <a
              href={artifact.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ff5a1f]/40 bg-[#ff5a1f]/12 px-4 py-1.5 text-xs font-medium text-[#f5f5f7] transition-colors hover:bg-[#ff5a1f]"
            >
              <Download className="h-3.5 w-3.5" />
              Download
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </SpotlightCard>
        ))}
      </div>
    </RouteScaffold>
  );
}
