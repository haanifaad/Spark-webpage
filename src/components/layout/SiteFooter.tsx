import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { FOOTER_GROUPS, PRODUCT } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-white/[0.08] bg-[#060609]">
      <div className="spark-shimmer-line h-px w-full opacity-70" />
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/spark-logo.png"
                alt="SPARK 2.0"
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-contain"
              />
              <div>
                <p className="text-sm font-semibold tracking-[0.16em] text-[#f5f5f7]">
                  SPARK <span className="text-[#ff5a1f]">2.0</span>
                </p>
                <p className="font-mono text-[11px] text-[#6e6e7a]">
                  {PRODUCT.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#a1a1ad]">
              Local-first personal AI agent ecosystem for personal assistance,
              computer use, visual interaction, tools, workflows, and
              permission-controlled autonomy.
            </p>
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#6e6e7a]">
              Developed by {PRODUCT.developer} at {PRODUCT.organization}.
              <br />
              {PRODUCT.upstreamCredit}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#6e6e7a] uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => {
                    const isExternal = "external" in link && link.external;
                    return (
                      <li key={link.label}>
                        {isExternal ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-[#a1a1ad] transition-colors hover:text-[#ff7a38]"
                          >
                            {link.label}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-sm text-[#a1a1ad] transition-colors hover:text-[#f5f5f7]"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6e6e7a] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PRODUCT.organization} · {PRODUCT.developer}
          </p>
          <p className="font-mono">
            Verified release data synced from {PRODUCT.releaseTag} ({PRODUCT.organization})
          </p>
        </div>
      </Container>
    </footer>
  );
}
