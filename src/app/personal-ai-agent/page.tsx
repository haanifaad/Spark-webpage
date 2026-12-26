import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Personal AI Agent",
  description: "How SPARK 2.0 works as a persistent, permission-controlled personal AI agent ecosystem.",
  path: "/personal-ai-agent",
});

export default function PersonalAiAgentPage() {
  return (
    <RouteScaffold
      eyebrow="Personal AI Agent"
      title="Beyond chatbots. Built to act with consent."
      description="Persistent agent sessions, isolated workspaces, multi-provider CLI orchestration, proactive follow-ups, and an embedded browser — all owned on your hardware."
      status="available"
      plannedSections={[
        "Interactive architecture diagram",
        "Agent lifecycle & queue recovery",
        "Multi-provider independence",
        "Human-in-the-loop permission model",
      ]}
    />
  );
}
