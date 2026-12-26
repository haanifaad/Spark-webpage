import { ArrowUpRight, CheckCircle2, GitCommit } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  formatBytes,
  LATEST_RELEASE,
  VERIFIED_ARTIFACTS,
} from "@/data/releases";
import { PRODUCT } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Releases",
  description:
    "Verified release notes, commit traceability, checksums, and platform compatibility matrix for SPARK 2.0.",
  path: "/releases",
});

const HIGHLIGHTS = [
  "Windows x64 NSIS installer & portable executable rebuilt on commit 362f901 bundling the compiled Screen Dive runtime (vendor/screen-dive/), Settings topTabs grid/drag-region fixes, and SPARK branding across login, notifications, browser PiP, MCP & Moonlight pages.",
  "Merged standalone Screen Dive companion app & C# native engine (screendive-native.exe) into screen-dive/ with strictly isolated user-only bridge.",
  "Fixed Windows EPERM atomic SQLite swap issue in src/backend/backup/backup-restore.ts (backup.test.ts 5/5 passing).",
  "First verified iOS / iPadOS / watchOS Simulator build produced on macos-26 (Xcode 26) with watchOS 26 compiler guard.",
  "Full multi-platform CI pipeline: macOS (ARM64 & Intel x64), Linux (x64 & ARM64 AppImage), Android & Wear OS (APK & AAB), Chrome Extension, Obsidian Plugin, Web/Landing/Status bundles, and Linux x64 Docker image.",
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
                {LATEST_RELEASE.tag} · latest Windows commit {LATEST_RELEASE.latestCommit}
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
            <thead className="border-b border-white/[0.08] font-mono text-[11px] text-[#6e6e7a] uppercase">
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
                    <span className="font-mono text-[#6e6e7a]">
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
                  <td className="px-4 py-3 font-mono text-[#6e6e7a]">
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
    </RouteScaffold>
  );
}
