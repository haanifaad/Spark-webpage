import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  Eye,
  Shield,
  Terminal,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { IgnitionField } from "@/components/motion/IgnitionField";
import {
  MagneticButton,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CAPABILITY_DOMAINS } from "@/data/capabilities";
import { ALL_ROUTES, PRODUCT } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Home",
  path: "/",
});

const ICON_MAP = {
  cpu: Cpu,
  eye: Eye,
  terminal: Terminal,
  workflow: Workflow,
  shield: Shield,
  database: Database,
} as const;

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20">
        <div className="spark-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff5a1f]/10 blur-[140px]"
        />
        <IgnitionField className="pointer-events-none absolute inset-0 z-0 opacity-90" />

        <Container className="relative z-10">
          <Reveal className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#0e0e13]/80 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#ff5a1f] spark-pulse-dot" />
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#a1a1ad] uppercase">
                {PRODUCT.version} · {PRODUCT.releaseTag} Live · {PRODUCT.organization}
              </span>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <Image
                src="/brand/spark-logo.png"
                alt="SPARK 2.0"
                width={64}
                height={64}
                className="h-14 w-14 rounded-2xl border border-white/10 bg-[#0d0d12] object-contain p-1 sm:h-16 sm:w-16"
                priority
              />
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#ff7a38] uppercase">
                  {PRODUCT.category}
                </p>
                <p className="text-sm text-[#a1a1ad]">
                  Developed by {PRODUCT.developer}
                </p>
              </div>
            </div>

            <h1 className="mt-8 text-5xl font-semibold tracking-tight text-[#f5f5f7] sm:text-6xl lg:text-7xl">
              {PRODUCT.tagline.split("ignites")[0]}
              <span className="text-[#ff5a1f]">ignites</span>
              {PRODUCT.tagline.split("ignites")[1]}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#a1a1ad]">
              SPARK 2.0 is a local-first personal AI agent ecosystem built for
              personal assistance, computer use, visual interaction, tools,
              workflows, and permission-controlled autonomy — not a traditional
              chatbot.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  href="/download"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff5a1f] px-6 py-3 text-sm font-medium text-white shadow-[0_0_32px_rgba(255,90,31,0.38)] transition-colors hover:bg-[#ff7a38]"
                >
                  <Download className="h-4 w-4" />
                  Download {PRODUCT.releaseTag}
                </Link>
              </MagneticButton>
              <Link
                href="/personal-ai-agent"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#f5f5f7] transition-colors hover:border-[#ff5a1f]/45"
              >
                Explore Agent Architecture
                <ArrowRight className="h-4 w-4 text-[#ff7a38]" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      <div className="spark-shimmer-line h-px w-full" />

      <section className="py-20">
        <Container>
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#ff7a38] uppercase">
                Verified Capability Domains
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#f5f5f7] sm:text-4xl">
                Built around real execution & explicit status
              </h2>
            </div>
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-1.5 text-sm text-[#a1a1ad] transition-colors hover:text-[#ff7a38]"
            >
              All capabilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITY_DOMAINS.map((domain) => {
              const Icon = ICON_MAP[domain.icon];
              return (
                <StaggerItem key={domain.id}>
                  <SpotlightCard className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#14141b] text-[#ff7a38]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <StatusBadge status={domain.status} />
                      </div>
                      <h3 className="mt-5 text-lg font-medium text-[#f5f5f7]">
                        {domain.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#a1a1ad]">
                        {domain.summary}
                      </p>
                    </div>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </Container>
      </section>

      <section className="py-8">
        <Container>
          <Reveal>
            <SpotlightCard className="p-8 sm:p-10">
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <Image
                    src="/brand/screen-dive-logo.png"
                    alt="Screen Dive"
                    width={52}
                    height={52}
                    className="h-13 w-13 rounded-xl border border-white/10 bg-[#0d0d12] object-contain p-1.5"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-xl font-semibold text-[#f5f5f7]">
                        Screen Dive Visual Interaction
                      </h2>
                      <StatusBadge status="in-development" />
                    </div>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#a1a1ad]">
                      A strictly user-only visual desktop companion integrated into SPARK 2.0
                      with live screen overlay, OCR, annotations, native Windows engine
                      (`screendive-native.exe`), and explicit permission isolation.
                    </p>
                  </div>
                </div>
                <Link
                  href="/capabilities"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-[#f5f5f7] transition-colors hover:border-[#ff5a1f]/50"
                >
                  Inspect Capabilities
                  <ArrowRight className="h-4 w-4 text-[#ff7a38]" />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <Reveal>
            <p className="font-mono text-xs tracking-[0.18em] text-[#ff7a38] uppercase">
              Explore the Ecosystem
            </p>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ALL_ROUTES.filter((r) => r.href !== "/").map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group rounded-xl border border-white/[0.08] bg-[#0d0d12]/70 p-4 transition-all hover:border-[#ff5a1f]/40 hover:bg-[#13131a]"
              >
                <p className="font-mono text-xs text-[#ff7a38]">{route.href}</p>
                <p className="mt-1.5 text-sm font-medium text-[#f5f5f7]">
                  {route.label}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-[#8c8c99]">
                  {route.description}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
