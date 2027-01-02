export type FeatureStatus =
  | "available"
  | "experimental"
  | "in-development"
  | "planned";

export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const PRODUCT = {
  name: "SPARK",
  version: "SPARK 2.0",
  releaseTag: "v2.1.2",
  previousReleaseTag: "v2.1.1",
  tagline: "The AI that ignites itself.",
  category: "Personal AI Agent Ecosystem",
  developer: "Haani Faad",
  organization: "Zohin-X",
  repositoryUrl: "https://github.com/haanifaad/Spark2.0",
  websiteRepoUrl: "https://github.com/haanifaad/Spark-webpage",
  releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.2",
  previousReleaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.1",
  checksumsUrl:
    "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SHA256SUMS.txt",
  upstreamCredit:
    "Built on the OpenBot open-source foundation (Synthetify Labs sp. z o.o.). Original LICENSE and NOTICE preserved.",
} as const;

export const PRIMARY_NAV: NavItem[] = [
  {
    label: "Agent",
    href: "/personal-ai-agent",
    description: "How SPARK operates as a local-first personal AI agent.",
  },
  {
    label: "Capabilities",
    href: "/capabilities",
    description: "Computer use, Screen Dive, workflows, memory, and backups.",
  },
  {
    label: "Use Cases",
    href: "/use-cases",
    description: "Practical personal and engineering workflows.",
  },
  {
    label: "Integrations",
    href: "/integrations",
    description: "Providers, messaging channels, Obsidian, and Chrome.",
  },
  {
    label: "Security",
    href: "/security",
    description: "Local-first storage, permissions, and safety boundaries.",
  },
  {
    label: "Docs",
    href: "/docs",
    description: "Architecture, installation, and developer documentation.",
  },
];

export const ALL_ROUTES: NavItem[] = [
  { label: "Home", href: "/", description: "SPARK 2.0 overview." },
  {
    label: "About",
    href: "/about",
    description: "Vision, identity, and open-source foundation.",
  },
  ...PRIMARY_NAV,
  {
    label: "Download",
    href: "/download",
    description: "Verified v2.1.2 (SPARK 2.1 Legacy) builds, SHA-256 checksums, and v2.1.1 / v2.1.0 / v2.0.2 / v2.0.1 / v2.0.0 archive.",
  },
  {
    label: "Releases",
    href: "/releases",
    description: "Verified release notes and platform status.",
  },
];

export const FOOTER_GROUPS = [
  {
    title: "Product",
    links: [
      { label: "Personal AI Agent", href: "/personal-ai-agent" },
      { label: "Capabilities", href: "/capabilities" },
      { label: "Use Cases", href: "/use-cases" },
      { label: "Integrations", href: "/integrations" },
    ],
  },
  {
    title: "Distribution",
    links: [
      { label: "Download", href: "/download" },
      { label: "Releases", href: "/releases" },
      { label: "Documentation", href: "/docs" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    title: "Organization",
    links: [
      { label: "About SPARK & Zohin-X", href: "/about" },
      { label: "GitHub — Spark2.0", href: PRODUCT.repositoryUrl, external: true },
      {
        label: "GitHub — Website",
        href: PRODUCT.websiteRepoUrl,
        external: true,
      },
      { label: "v2.1.2 Release", href: PRODUCT.releaseUrl, external: true },
      { label: "v2.1.1 (Previous)", href: PRODUCT.previousReleaseUrl, external: true },
      { label: "v2.1.0 (Archive)", href: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.0", external: true },
      { label: "v2.0.2 (Archive)", href: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.2", external: true },
      { label: "v2.0.1 (Archive)", href: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.1", external: true },
      { label: "v2.0.0 (Archive)", href: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.0", external: true },
    ],
  },
] as const;

export const STATUS_META: Record<
  FeatureStatus,
  { label: string; summary: string }
> = {
  available: {
    label: "Available",
    summary: "Implemented and shipped in SPARK 2.1 Legacy (v2.1.2).",
  },
  experimental: {
    label: "Experimental",
    summary: "Functional for testing; unsigned or pending broader validation.",
  },
  "in-development": {
    label: "In Development",
    summary: "Backend or UI foundation exists; full integration is underway.",
  },
  planned: {
    label: "Planned",
    summary: "On the roadmap; not yet implemented in v2.1.2.",
  },
};
