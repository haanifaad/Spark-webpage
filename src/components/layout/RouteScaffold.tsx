import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { Container } from "@/components/ui/Container";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { FeatureStatus } from "@/data/site";

interface PageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  status: FeatureStatus;
  children: ReactNode;
}

export function RouteScaffold({
  eyebrow,
  title,
  description,
  status,
  children,
}: PageShellProps) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40">
      <div
        aria-hidden="true"
        className="spark-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-40"
      />
      <Container className="relative z-10">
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

        <div className="mt-12 space-y-12">{children}</div>
      </Container>
    </section>
  );
}
