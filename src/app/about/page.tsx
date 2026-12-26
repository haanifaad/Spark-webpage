import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { PRODUCT } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description: "Vision, identity, and open-source foundation of SPARK 2.0 by Haani Faad at Zohin-X.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <RouteScaffold
      eyebrow="About"
      title="Built by Haani Faad at Zohin-X."
      description={`SPARK 2.0 is a local-first personal AI agent ecosystem focused on personal ownership, safe autonomy, and cross-device continuity. ${PRODUCT.upstreamCredit}`}
      status="available"
      plannedSections={[
        "Product vision & local-first principles",
        "Zohin-X & developer identity",
        "OpenBot foundation attribution & licensing",
        "Roadmap & transparency commitments",
      ]}
    />
  );
}
