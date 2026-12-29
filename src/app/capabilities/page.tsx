import Image from "next/image";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { CapabilityPlayground } from "@/components/ui/CapabilityPlayground";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CAPABILITY_DOMAINS } from "@/data/capabilities";
import { STATUS_META } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Capabilities",
  description:
    "Verified capabilities across computer use, Screen Dive, workflows, memory, smart inbox, and encrypted backups.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <RouteScaffold
      eyebrow="Capabilities"
      title="Tools, visual interaction, and workflows."
      description="Every SPARK 2.0 capability is labeled explicitly as Available, Experimental, In Development, or Planned based on the actual Spark2.0 repository."
      status="available"
    >
      <Reveal>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(STATUS_META) as Array<keyof typeof STATUS_META>).map(
            (key) => (
              <div
                key={key}
                className="rounded-xl border border-white/[0.08] bg-[#0d0d12]/70 p-4"
              >
                <StatusBadge status={key} />
                <p className="mt-2 text-xs leading-relaxed text-[#a1a1ad]">
                  {STATUS_META[key].summary}
                </p>
              </div>
            ),
          )}
        </div>
      </Reveal>

      <Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_DOMAINS.map((domain) => (
            <SpotlightCard key={domain.id}>
              <StatusBadge status={domain.status} />
              <h2 className="mt-4 text-lg font-medium text-[#f5f5f7]">
                {domain.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1ad]">
                {domain.summary}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <CapabilityPlayground />
      </Reveal>

      <Reveal>
        <SpotlightCard className="p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <Image
              src="/brand/screen-dive-logo.png"
              alt="Screen Dive"
              width={56}
              height={56}
              className="h-14 w-14 shrink-0 rounded-xl border border-white/10 bg-[#0d0d12] object-contain p-1.5"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-semibold text-[#f5f5f7]">
                  Screen Dive (Merged in screen-dive/)
                </h2>
                <StatusBadge status="in-development" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1ad]">
                Includes a React/Electron desktop companion, live HUD & overlay windows,
                annotation editor, OCR/window-organizer/teaching plugins, provider settings
                (Ollama and cloud endpoints), and a native Windows C# engine
                (<code className="font-mono text-xs text-[#f5f5f7]">engine/ScreenDiveNative.cs</code>).
                Integrated through a strictly user-only IPC bridge that agents, MCP
                registries, routines, and Team APIs cannot import.
              </p>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </RouteScaffold>
  );
}
