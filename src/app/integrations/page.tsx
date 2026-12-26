import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Integrations",
  description: "AI provider CLIs, messaging channels, Obsidian plugin, Chrome extension, and MCP integrations.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <RouteScaffold
      eyebrow="Integrations"
      title="Connected to the tools you already use."
      description="Explore verified local AI provider CLIs, custom OpenAI-compatible/ACP endpoints, MCP servers, Chrome extension, Obsidian plugin, and self-hosted channel integrations."
      status="available"
      plannedSections={[
        "Provider CLI compatibility table",
        "Chrome MV3 extension & Obsidian plugin",
        "Slack, Discord, Telegram & WhatsApp channels",
        "MCP server & OAuth remote access",
      ]}
    />
  );
}
