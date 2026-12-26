import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/ui/Container";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { FeatureStatus } from "@/data/site";

interface RouteScaffoldProps {
  eyebrow: string;
  title: string;
  description: string;
  status: FeatureStatus;
  plannedSections: string[];
  children?: ReactNode;
}

export function RouteScaffold({
  eyebrow,
  title,
  description,
  status,
  plannedSections,
  children,
}: RouteScaffoldProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-[#ff7a38] uppercase">
              {eyebrow}
            </span>
            <StatusBadge status={status} />
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-[#f5f5f7] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1ad] sm:text-lg">
            {description}
          </p>
        </Reveal>

        {children && <div className="mt-12">{children}</div>}

        <Reveal delay={0.12} className="mt-12">
          <SpotlightCard>
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#ff7a38] uppercase">
                  Task 01 Foundation Scaffold
                </p>
                <h2 className="mt-2 text-lg font-medium text-[#f5f5f7]">
                  Scheduled sections for full page implementation
                </h2>
                <ul className="mt-4 grid gap-2 text-sm text-[#a1a1ad] sm:grid-cols-2">
                  {plannedSections.map((section) => (
                    <li key={section} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a1f]" />
                      {section}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm text-[#f5f5f7] transition-colors hover:border-[#ff5a1f]/50"
              >
                Back to overview
                <ArrowRight className="h-4 w-4 text-[#ff7a38]" />
              </Link>
            </div>
          </SpotlightCard>
        </Reveal>
      </Container>
    </section>
  );
}
