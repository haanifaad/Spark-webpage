import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Integrations",
  description:
    "AI provider CLIs, messaging channels, Obsidian plugin, Chrome MV3 extension, and MCP integrations in SPARK 2.0.",
  path: "/integrations",
});

const GROUPS = [
  {
    title: "AI Provider CLIs & Runtimes",
    status: "available" as const,
    items: [
      "Codex App Server",
      "Claude Code",
      "Grok CLI",
      "OpenCode",
      "Gemini / Antigravity",
      "Cursor",
      "Cline",
      "Kimi Code",
      "Devin",
      "GitHub Copilot CLI",
      "Mistral Vibe",
      "Hermes Agent",
      "Custom OpenAI-compatible & ACP endpoints",
    ],
  },
  {
    title: "Ecosystem Clients & Extensions",
    status: "available" as const,
    items: [
      "Chrome Browser Extension (MV3)",
      "Obsidian Sidebar Plugin",
      "SolidJS Web Workspace (/app)",
      "Expo Mobile Companion (Android / iOS / iPadOS)",
      "Wear OS & watchOS Companion Targets",
    ],
  },
  {
    title: "Channels & Protocols",
    status: "available" as const,
    items: [
      "Slack",
      "Discord",
      "Telegram",
      "Email",
      "WhatsApp (@spark/whatsapp)",
      "MCP Server (stdio / HTTPS)",
      "Remote MCP OAuth Access",
      "External OpenBot Server Connector (disconnected by default)",
    ],
  },
];

export default function IntegrationsPage() {
  return (
    <RouteScaffold
      eyebrow="Integrations"
      title="Connected to the tools you already use."
      description="Verified provider CLIs, companion clients, messaging channels, and protocol bridges present in the SPARK 2.0 source repository."
      status="available"
    >
      <Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {GROUPS.map((group) => (
            <SpotlightCard key={group.title}>
              <StatusBadge status={group.status} />
              <h2 className="mt-4 text-lg font-medium text-[#f5f5f7]">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-[#a1a1ad]">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5a1f]" />
                    <span>{item}</span>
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
