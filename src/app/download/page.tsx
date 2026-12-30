import { ArrowUpRight, Download, ShieldAlert } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { ChecksumVerifier } from "@/components/ui/ChecksumVerifier";
import { RecommendedDownload } from "@/components/ui/RecommendedDownload";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  type ArtifactCategory,
  CATEGORY_LABELS,
  formatBytes,
  LATEST_RELEASE,
  VERIFIED_ARTIFACTS,
} from "@/data/releases";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Download",
  description:
    "Verified SPARK v2.1.0 installers, mobile testing builds, extensions, web bundles, Docker image, SHA-256 checksums, and previous v2.0.2 / v2.0.1 / v2.0.0 releases.",
  path: "/download",
});

const CATEGORY_ORDER: ArtifactCategory[] = [
  "desktop",
  "mobile",
  "extensions",
  "self-hosted",
];

export default function DownloadPage() {
  return (
    <RouteScaffold
      eyebrow={`Download · ${LATEST_RELEASE.tag}`}
      title="Verified SPARK 2.0 distributions."
      description={`All ${LATEST_RELEASE.verifiedCount} release assets on ${LATEST_RELEASE.tag} are served directly from GitHub Releases (commit ${LATEST_RELEASE.latestCommit}). Looking for v2.0.2, v2.0.1, or v2.0.0? See the Previous Releases archive on /releases.`}
      status="available"
    >
      <Reveal>
        <RecommendedDownload />
      </Reveal>

      <Reveal>
        <ChecksumVerifier />
      </Reveal>

      <Reveal>
        <SpotlightCard className="border-[#ff5a1f]/30 bg-[#120d0b]/80">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#ff7a38]" />
              <div className="text-sm text-[#d4d4dc]">
                <strong className="text-[#f5f5f7]">Signing notice:</strong>{" "}
                Desktop installers are currently unsigned/un-notarized, Android &
                Wear OS builds are labelled <code className="font-mono">-testing</code>{" "}
                (no production keystore configured), and iOS is an unsigned
                Simulator bundle (requires Apple Developer certificates for a
                signed <code className="font-mono">.ipa</code>).
              </div>
            </div>
            <a
              href={LATEST_RELEASE.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-[#f5f5f7] transition-colors hover:border-[#ff5a1f]/60"
            >
              GitHub Release
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </SpotlightCard>
      </Reveal>

      {CATEGORY_ORDER.map((category) => {
        const items = VERIFIED_ARTIFACTS.filter((a) => a.category === category);
        return (
          <Reveal key={category}>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h2 className="text-xl font-semibold text-[#f5f5f7]">
                {CATEGORY_LABELS[category]}
              </h2>
              <span className="font-mono text-xs text-[#8c8c99]">
                {items.length} artifacts
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {items.map((artifact) => (
                <SpotlightCard
                  key={artifact.id}
                  className="flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#ff7a38]">
                        {artifact.platform} · {artifact.architecture}
                      </span>
                      <StatusBadge status={artifact.status} />
                    </div>
                    <h3 className="mt-2 font-mono text-sm font-medium text-[#f5f5f7]">
                      {artifact.fileName}
                    </h3>
                    <p className="mt-1 text-xs text-[#a1a1ad]">
                      {formatBytes(artifact.sizeBytes)} · {artifact.signingStatus}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#8c8c99]">
                      {artifact.buildRef}
                    </p>
                    {artifact.notes && (
                      <p className="mt-2 text-xs text-[#a1a1ad]">
                        {artifact.notes}
                      </p>
                    )}
                    <p
                      className="mt-3 truncate rounded-lg border border-white/[0.06] bg-[#07070a] px-2.5 py-1.5 font-mono text-[11px] text-[#a1a1ad]"
                      title={artifact.sha256}
                    >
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
          </Reveal>
        );
      })}
    </RouteScaffold>
  );
}
