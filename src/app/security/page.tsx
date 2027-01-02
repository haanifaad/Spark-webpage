import { AlertTriangle, Lock, ShieldCheck } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security",
  description:
    "Local-first storage model, execution warnings, Screen Dive isolation, and unsigned build disclosures for SPARK 2.0.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <RouteScaffold
      eyebrow="Security"
      title="Explicit permissions. Honest disclosures."
      description="SPARK 2.0 gives users ownership of their data while being upfront about agent execution privileges and current code-signing status."
      status="available"
    >
      <Reveal>
        <SpotlightCard className="border-[#ff5a1f]/35 bg-[#130c09]/85">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#ff7a38]" />
            <div>
              <h2 className="text-base font-semibold text-[#f5f5f7]">
                Agent Execution Risk Warning
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#d4d4dc]">
                After explicit first-launch consent, agents run with{" "}
                <code className="font-mono text-xs text-[#ff9c5c]">
                  danger-full-access
                </code>{" "}
                and{" "}
                <code className="font-mono text-xs text-[#ff9c5c]">
                  approvalPolicy: never
                </code>
                . They can read and modify files, execute commands, access the
                network, and control the embedded browser. Run only tasks and
                agents you trust, and maintain backups.
              </p>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          <SpotlightCard>
            <div className="flex items-center gap-2 text-[#ff7a38]">
              <Lock className="h-4 w-4" />
              <span className="font-mono text-xs tracking-wider uppercase">
                Local-First & Encryption
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#a1a1ad]">
              <li>
                Workspaces, SQLite history (<code className="font-mono text-xs">openbot.db</code>),
                and browser profiles reside locally on your machine.
              </li>
              <li>
                <strong className="text-[#f5f5f7]">.sparkbackup archives:</strong>{" "}
                Chunked AES-256-GCM + <code className="font-mono text-xs">scrypt</code>{" "}
                streaming encryption with integrity verification and schema migration
                dry-run before atomic swap.
              </li>
              <li>
                <strong className="text-[#f5f5f7]">Screen Dive isolation:</strong>{" "}
                User-only IPC bridge and owner/admin-only <code className="font-mono text-xs">screen-dive-v1</code>{" "}
                Team API remote control for SPARK mobile; never reachable by agents, bots,
                MCP servers, routines, or automated workflows.
              </li>
            </ul>
          </SpotlightCard>

          <SpotlightCard>
            <div className="flex items-center gap-2 text-[#ff7a38]">
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-xs tracking-wider uppercase">
                Signing & Verification Status
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#a1a1ad]">
              <li>
                <strong className="text-[#f5f5f7]">Windows / macOS / Linux:</strong>{" "}
                Unsigned/un-notarized in <code className="font-mono text-xs">v2.1.2</code> (and previous <code className="font-mono text-xs">v2.1.1</code> / <code className="font-mono text-xs">v2.1.0</code> / <code className="font-mono text-xs">v2.0.2</code> / <code className="font-mono text-xs">v2.0.1</code> / <code className="font-mono text-xs">v2.0.0</code>).
                Verify downloads against <code className="font-mono text-xs">SHA256SUMS.txt</code>{" "}
                and <code className="font-mono text-xs">SHA256SUMS-windows.txt</code>.
              </li>
              <li>
                <strong className="text-[#f5f5f7]">Android & Wear OS:</strong>{" "}
                Android & Wear OS Gradle build timed out during v2.1.2; links point to the latest verified v2.1.0 testing builds until production keystore secrets are configured.
              </li>
              <li>
                <strong className="text-[#f5f5f7]">iOS / iPadOS / watchOS:</strong>{" "}
                Unsigned Simulator archive only; signed <code className="font-mono text-xs">.ipa</code>{" "}
                requires Apple Developer certificates and provisioning profiles.
              </li>
            </ul>
          </SpotlightCard>
        </div>
      </Reveal>
    </RouteScaffold>
  );
}
