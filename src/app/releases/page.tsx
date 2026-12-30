import { ArrowUpRight, CheckCircle2, GitCommit, History } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  formatBytes,
  LATEST_RELEASE,
  PREVIOUS_RELEASES,
  VERIFIED_ARTIFACTS,
} from "@/data/releases";
import { PRODUCT } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Releases",
  description:
    "Verified release notes, commit traceability, checksums, previous release archive (v2.0.2, v2.0.1, v2.0.0), and platform compatibility matrix for SPARK.",
  path: "/releases",
});

const HIGHLIGHTS = [
  "Added Boss Bot project orchestration (0096-boss-bot.ts) with a rule-based objective planner, non-overridable safety matrix, task state machine, independent verification gates, supervision alerts, pause/resume controls, and opt-in redacted cross-project lessons.",
  "Added Projects Core & Intelligence (0094, 0095), OpenMausBot SQLite runtime persistence (0093), and Screen Dive security hardening (safeUrl.ts, secretCodec.ts, modelConfig.ts; 22/22 Screen Dive tests passing).",
  "Fixed Boss Bot double-resolution approval bug (AND status = 'pending' + error propagation), folder access check (f.found + read-write), UI try/catch handlers, and rebuilt preload bundle (1296 methods exposed).",
  "Added bundled in-app What's New notes for 2.1.0 across English and all 16 translated locales, plus updated CHANGELOG.md.",
  "Windows x64 (run 52770515508) and multi-platform builds (run 52770515542, commit ab9ba31) published with combined SHA256SUMS.txt (27 assets). iOS Simulator carried forward from v2.0.2; v2.0.2, v2.0.1, and v2.0.0 preserved below.",
];

export default function ReleasesPage() {
  return (
    <RouteScaffold
      eyebrow={`Releases · ${LATEST_RELEASE.tag}`}
      title={`${LATEST_RELEASE.title}`}
      description={`Official release archive on ${PRODUCT.repositoryUrl}. Currently hosting ${LATEST_RELEASE.verifiedCount} verified assets including installers, updater manifests (latest*.yml), and SHA-256 checksums.`}
      status="available"
    >
      <Reveal>
        <SpotlightCard>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <GitCommit className="h-4 w-4 text-[#ff7a38]" />
              <span className="font-mono text-xs text-[#f5f5f7]">
                {LATEST_RELEASE.tag} (Latest) · commit {LATEST_RELEASE.latestCommit}
              </span>
            </div>
            <a
              href={LATEST_RELEASE.releaseUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ff7a38] hover:underline"
            >
              View on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#a1a1ad]">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6ee7b7]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>

      <Reveal>
        <h2 className="text-xl font-semibold text-[#f5f5f7]">
          Platform Compatibility & Verification Matrix
        </h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0d0d12]/80">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-white/[0.08] font-mono text-[11px] text-[#8c8c99] uppercase">
              <tr>
                <th className="px-4 py-3">Platform</th>
                <th className="px-4 py-3">Artifact</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Build Ref</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {VERIFIED_ARTIFACTS.map((item) => (
                <tr key={item.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-[#f5f5f7]">
                    {item.platform}{" "}
                    <span className="font-mono text-[#8c8c99]">
                      ({item.architecture})
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-[#d4d4dc]">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#ff7a38] hover:underline"
                    >
                      {item.fileName}
                    </a>
                  </td>
                  <td className="px-4 py-3 font-mono text-[#a1a1ad]">
                    {formatBytes(item.sizeBytes)}
                  </td>
                  <td className="px-4 py-3 font-mono text-[#8c8c99]">
                    {item.buildRef}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <Reveal>
        <div className="flex items-center gap-2.5">
          <History className="h-5 w-5 text-[#ff7a38]" />
          <h2 className="text-xl font-semibold text-[#f5f5f7]">
            Previous Releases
          </h2>
        </div>
        <div className="mt-4 space-y-4">
          {PREVIOUS_RELEASES.map((prev) => (
            <SpotlightCard key={prev.tag}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#a1a1ad] uppercase">
                    Previous release
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-[#f5f5f7]">
                    {prev.tag} — {prev.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#8c8c99]">
                    commit {prev.latestCommit} · {prev.assetCount} archived assets
                  </p>
                </div>
                <a
                  href={prev.releaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ff7a38] hover:underline"
                >
                  Open {prev.tag} on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-[#a1a1ad]">
                {prev.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff7a38]/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-4">
                {prev.artifacts.map((art) => (
                  <a
                    key={art.fileName}
                    href={art.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-[#d4d4dc] transition-colors hover:border-[#ff5a1f]/50 hover:text-[#f5f5f7]"
                  >
                    {art.fileName} ({formatBytes(art.sizeBytes)})
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
    </RouteScaffold>
  );
}
