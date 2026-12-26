import { ArrowUpRight } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { PRODUCT } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Vision, identity, and open-source foundation of SPARK 2.0 by Haani Faad at Zohin-X.",
  path: "/about",
});

const IDENTITY = [
  ["Product", PRODUCT.name],
  ["Version", PRODUCT.version],
  ["Tagline", PRODUCT.tagline],
  ["Category", PRODUCT.category],
  ["Developer", PRODUCT.developer],
  ["Organization", PRODUCT.organization],
  ["License", "PolyForm Noncommercial License 1.0.0 (preserved from upstream)"],
  ["Upstream Foundation", "OpenBot (Copyright Synthetify Labs sp. z o.o.)"],
];

export default function AboutPage() {
  return (
    <RouteScaffold
      eyebrow="About"
      title="Built by Haani Faad at Zohin-X."
      description="SPARK 2.0 is a local-first personal AI agent ecosystem focused on personal ownership, safe autonomy, visual interaction, and cross-device continuity — not a cloud chatbot wrapper."
      status="available"
    >
      <Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          <SpotlightCard>
            <h2 className="text-lg font-semibold text-[#f5f5f7]">
              Official Product Identity
            </h2>
            <dl className="mt-4 divide-y divide-white/[0.06] text-sm">
              {IDENTITY.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2.5">
                  <dt className="font-mono text-xs text-[#6e6e7a]">{label}</dt>
                  <dd className="text-right text-[#f5f5f7]">{value}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>

          <SpotlightCard className="flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-lg font-semibold text-[#f5f5f7]">
                Core Design Principles
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#a1a1ad]">
                <li>
                  <strong className="text-[#f5f5f7]">Local-First Ownership:</strong>{" "}
                  Workspaces, SQLite history (<code className="font-mono text-xs">openbot.db</code>),
                  and browser profiles stay on the user&apos;s hardware.
                </li>
                <li>
                  <strong className="text-[#f5f5f7]">Multi-Provider Independence:</strong>{" "}
                  Switch between Codex, Claude Code, Grok CLI, OpenCode, Gemini, Cursor,
                  Cline, and custom endpoints inside one unified workspace.
                </li>
                <li>
                  <strong className="text-[#f5f5f7]">Honest Engineering Status:</strong>{" "}
                  Unsigned builds, testing APKs, and in-development engines are always
                  labeled transparently — never marketed as finished guarantees.
                </li>
                <li>
                  <strong className="text-[#f5f5f7]">Open-Source Integrity:</strong>{" "}
                  Original <code className="font-mono text-xs">LICENSE</code>,{" "}
                  <code className="font-mono text-xs">NOTICE</code>, and upstream
                  attribution are preserved intact.
                </li>
              </ul>
            </div>
            <a
              href={PRODUCT.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-mono text-[#f5f5f7] transition-colors hover:border-[#ff5a1f]/50"
            >
              Inspect Spark2.0 on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </SpotlightCard>
        </div>
      </Reveal>
    </RouteScaffold>
  );
}
