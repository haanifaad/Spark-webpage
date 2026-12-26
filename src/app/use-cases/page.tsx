import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { FeatureStatus } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Use Cases",
  description:
    "Real-world personal assistance, engineering, visual desktop guidance, and self-hosted automation workflows with SPARK 2.0.",
  path: "/use-cases",
});

const CASES: Array<{
  title: string;
  status: FeatureStatus;
  summary: string;
  items: string[];
}> = [
  {
    title: "Software Engineering & Safe Rollback",
    status: "available",
    summary: "Run multi-provider coding agents against local repositories with full turn-level diffing.",
    items: [
      "Switch between Codex, Claude Code, Grok CLI, Cursor, and OpenCode per agent",
      "Capture Git-aware or Shadow snapshots before/after turns",
      "Revert individual files or full turns safely",
    ],
  },
  {
    title: "Visual Desktop Assistance (Screen Dive)",
    status: "in-development",
    summary: "Overlay-driven visual interaction controlled directly by the user.",
    items: [
      "Screen annotations and live HUD pill",
      "Quick OCR extraction and window organizer presets",
      "Local Ollama or cloud vision provider selection",
    ],
  },
  {
    title: "Personal Productivity & Smart Inbox",
    status: "in-development",
    summary: "Keep follow-ups, proactive offers, and scheduled deliveries in one triaged view.",
    items: [
      "Global Command Palette with fuzzy search",
      "Inspectable agent memory with recall provenance & budget meter",
      "Non-destructive Smart Inbox aggregation across channels",
    ],
  },
  {
    title: "Self-Hosted Team & Channel Workflows",
    status: "available",
    summary: "Coordinate agents across shared channels, webhooks, and external messaging apps.",
    items: [
      "Scheduled routines and dry-run workflow debugging",
      "Slack, Discord, Telegram, Email, and WhatsApp connectors",
      "Self-hosted Signal/coturn relay and Linux x64 Docker image",
    ],
  },
];

export default function UseCasesPage() {
  return (
    <RouteScaffold
      eyebrow="Use Cases"
      title="Personal leverage across every workflow."
      description="Real scenarios supported by SPARK 2.0's local-first architecture, multi-provider engine, and companion apps."
      status="available"
    >
      <Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {CASES.map((useCase) => (
            <SpotlightCard key={useCase.title}>
              <StatusBadge status={useCase.status} />
              <h2 className="mt-4 text-lg font-medium text-[#f5f5f7]">
                {useCase.title}
              </h2>
              <p className="mt-2 text-sm text-[#a1a1ad]">{useCase.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-[#d4d4dc]">
                {useCase.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5a1f]" />
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>
    </RouteScaffold>
  );
}
