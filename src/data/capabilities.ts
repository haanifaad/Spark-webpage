import type { FeatureStatus } from "./site";

export interface CapabilityDomain {
  id: string;
  title: string;
  summary: string;
  status: FeatureStatus;
  icon: "cpu" | "eye" | "terminal" | "workflow" | "shield" | "database";
}

export const CAPABILITY_DOMAINS: CapabilityDomain[] = [
  {
    id: "personal-assistance",
    title: "Personal Assistance & Memory",
    summary:
      "Persistent local-first agent sessions with isolated workspaces, proactive follow-ups, recall provenance, and inspectable memory budgets.",
    status: "available",
    icon: "cpu",
  },
  {
    id: "screen-dive",
    title: "Screen Dive Visual Interaction",
    summary:
      "Dedicated user-only visual desktop interaction companion with live overlay, annotations, OCR, and explicit permission controls.",
    status: "in-development",
    icon: "eye",
  },
  {
    id: "computer-use",
    title: "Computer Use & Embedded Browser",
    summary:
      "Optional desktop automation via cua-driver alongside sandboxed Electron WebContentsView browser profiles per agent.",
    status: "available",
    icon: "terminal",
  },
  {
    id: "workflows",
    title: "Typed Workflows & Dry-Run Debugging",
    summary:
      "Scheduled routines, event triggers, and side-effect-free workflow simulation with loop-aware validation.",
    status: "available",
    icon: "workflow",
  },
  {
    id: "permissions",
    title: "Permission-Controlled Autonomy",
    summary:
      "Explicit first-launch consent, scoped browser profiles, user-only Screen Dive bridge isolation, and turn-level workspace rollback.",
    status: "available",
    icon: "shield",
  },
  {
    id: "backups",
    title: "Encrypted Backups & Restore",
    summary:
      "Streaming .sparkbackup archives using chunked AES-256-GCM + scrypt with schema dry-run and atomic SQLite swaps.",
    status: "in-development",
    icon: "database",
  },
];
