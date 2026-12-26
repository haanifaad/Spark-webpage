import { Cpu, GitBranch, Layers, ShieldCheck } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Personal AI Agent",
  description:
    "How SPARK 2.0 works as a persistent, local-first, permission-controlled personal AI agent ecosystem.",
  path: "/personal-ai-agent",
});

const PILLARS = [
  {
    icon: Cpu,
    title: "Persistent Agent Sessions",
    body: "Each agent maintains an isolated workspace directory, SQLite conversation history, model/reasoning configuration, context compaction settings, and FIFO message queues with pause/resume/cancel recovery.",
  },
  {
    icon: Layers,
    title: "Multi-Provider Orchestration",
    body: "SPARK coordinates local provider CLIs and ACP runtimes — Codex App Server, Claude Code, Grok CLI, OpenCode, Gemini/Antigravity, Cursor, Cline, Kimi Code, Devin, GitHub Copilot CLI, Mistral Vibe, Hermes Agent, and custom OpenAI-compatible endpoints.",
  },
  {
    icon: GitBranch,
    title: "Snapshot, Diff & Rollback",
    body: "Turn-level Git-aware (GIT_INDEX_FILE) and Shadow workspace snapshots capture added, modified, deleted, and binary diffs with SHA-256 conflict checks and path/symlink containment.",
  },
  {
    icon: ShieldCheck,
    title: "Human-Controlled Autonomy",
    body: "Agents require explicit first-launch consent, use sandboxed browser profiles per agent, and never gain silent access to Screen Dive — keeping the visual companion strictly user-only.",
  },
];

export default function PersonalAiAgentPage() {
  return (
    <RouteScaffold
      eyebrow="Personal AI Agent"
      title="Beyond chatbots. Built to act with consent."
      description="Traditional chatbots answer one prompt in a browser tab. SPARK 2.0 runs persistent, tool-capable agents directly on your machine with inspectable memory, workflows, computer use, and explicit permission boundaries."
      status="available"
    >
      <Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <SpotlightCard key={pillar.title}>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#14141b] text-[#ff7a38]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-lg font-medium text-[#f5f5f7]">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#a1a1ad]">
                  {pillar.body}
                </p>
              </SpotlightCard>
            );
          })}
        </div>
      </Reveal>
    </RouteScaffold>
  );
}
