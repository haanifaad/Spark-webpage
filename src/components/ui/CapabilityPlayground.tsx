"use client";

import {
  CheckCircle2,
  Cpu,
  Database,
  Eye,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

type PlaygroundProtocol =
  | "guardrails-diff"
  | "model-router"
  | "workflows"
  | "rag-knowledge"
  | "screen-dive";

interface ProtocolScenario {
  id: PlaygroundProtocol;
  label: string;
  capability: string;
  surface: string;
  description: string;
  toggleLabel: string;
  defaultToggle: boolean;
  sampleInput: string;
  sampleInputAlt: string;
  normalResponse: Record<string, unknown>;
  altResponse: Record<string, unknown>;
}

const SCENARIOS: ProtocolScenario[] = [
  {
    id: "guardrails-diff",
    label: "Guardrails & Turn Diff",
    capability: "workspace-diff-v1 + guardrails-audit-v1",
    surface: "IPC / Team API V10",
    description:
      "Every agent turn snapshots modified workspace files, audits tool calls against workspace guardrails, and lets you revert any single file or the entire turn.",
    toggleLabel: "Simulate guarded write outside allowed path",
    defaultToggle: false,
    sampleInput:
      'teamClient.invoke("revertTurnFile", { agentId: "spark-core", turnId: "trn_91f2", path: "src/config.ts" })',
    sampleInputAlt:
      'guardrails.evaluateToolCall({ agentId: "spark-core", tool: "fs.write", targetPath: "/etc/hosts" })',
    normalResponse: {
      ok: true,
      snapshotId: "snap_trn_91f2",
      restoredFiles: ["src/config.ts"],
      conflictDetected: false,
      auditedTools: 4,
      blockedTools: 0,
    },
    altResponse: {
      allowed: false,
      policyProfile: "workspace-strict",
      ruleMatched: "deny-outside-workspace-root",
      audited: true,
      turnRollbackRequired: false,
      message: "Blocked write outside active workspace root.",
    },
  },
  {
    id: "model-router",
    label: "Model Router & 429 Failover",
    capability: "model-router-v1",
    surface: "AgentService / Team API",
    description:
      "Routes turns by cost or latency budget and records automatic mid-run provider failover whenever an upstream endpoint returns HTTP 429 or hits quota limits.",
    toggleLabel: "Simulate HTTP 429 mid-run failover",
    defaultToggle: true,
    sampleInput:
      'router.selectModel({ tier: "fast-code", maxCostUsdPerTurn: 0.04, allowLocalFallback: true })',
    sampleInputAlt:
      'router.handleProviderError({ status: 429, provider: "primary-cloud", fallbackChain: ["secondary-cloud", "ollama-local"] })',
    normalResponse: {
      selectedProvider: "primary-cloud",
      model: "claude-sonnet-4",
      estimatedTurnBudgetUsd: 0.025,
      failoverTriggered: false,
    },
    altResponse: {
      status: 429,
      failedProvider: "primary-cloud",
      failoverTarget: "secondary-cloud",
      failoverLatencyMs: 118,
      telemetryRecorded: true,
      turnResumedCleanly: true,
    },
  },
  {
    id: "workflows",
    label: "Workflow Dry-Run",
    capability: "workflows-dry-run-v1",
    surface: "Workflows Engine",
    description:
      "Simulates branches, loops, and trigger payloads without sending external messages, touching customer records, or firing webhooks.",
    toggleLabel: "Inject mock webhook trigger payload",
    defaultToggle: false,
    sampleInput:
      'workflows.dryRun({ workflowId: "wf_daily_triage", maxSteps: 12, sideEffects: "disabled" })',
    sampleInputAlt:
      'workflows.testTrigger({ workflowId: "wf_daily_triage", mockEvent: { type: "crm.deal.stalled", dealId: "dl_408" } })',
    normalResponse: {
      dryRun: true,
      sideEffectsExecuted: 0,
      visitedNodes: ["trigger.cron", "filter.stalled", "branch.notify-owner"],
      estimatedDurationMs: 420,
      warnings: [],
    },
    altResponse: {
      triggerMatched: true,
      mockEventId: "evt_mock_dl_408",
      branchTaken: "escalate_priority_high",
      draftedActionPreview: "Queue Smart Inbox follow-up (not sent in dry-run)",
      sideEffectsExecuted: 0,
    },
  },
  {
    id: "rag-knowledge",
    label: "Local FTS5 Knowledge",
    capability: "knowledge-collections-v1",
    surface: "SQLite FTS5 / openbot.search_knowledge",
    description:
      "Indexes local docs and markdown collections into SQLite FTS5 BM25 chunks with explicit provenance citations surfaced below agent responses.",
    toggleLabel: "Include citation provenance trace",
    defaultToggle: true,
    sampleInput:
      'knowledge.search({ collectionId: "architecture-docs", query: "atomic SQLite swap", limit: 3 })',
    sampleInputAlt:
      'openbot.search_knowledge({ query: "atomic SQLite swap", includeProvenance: true })',
    normalResponse: {
      hits: 2,
      topMatch: "src/backend/backup/backup-restore.ts",
      scoreBm25: -4.18,
      indexedLocalOnly: true,
    },
    altResponse: {
      hits: [
        {
          document: "SPARK-BACKUP-SPEC.md",
          chunkIndex: 4,
          bm25: -4.62,
          snippet: "Verify schema compatibility before atomic Windows SQLite handle swap.",
        },
      ],
      provenanceShownInUi: true,
      networkRequestsMade: 0,
    },
  },
  {
    id: "screen-dive",
    label: "Screen Dive Isolation",
    capability: "user-only IPC (excluded from Team API)",
    surface: "Screen Dive Companion",
    description:
      "Screen Dive scans local pixels, auto-redacts API keys/PII before optional AI analysis, and obeys Coach/Observe locks that agents cannot bypass.",
    toggleLabel: "Enable Privacy Blur & PII auto-redaction",
    defaultToggle: true,
    sampleInput:
      'screenDiveIpc.invoke("ai:coachAdvance", { sessionId: "sd_12", stepIndex: 1, coachMode: true })',
    sampleInputAlt:
      'privacyRedactor.scrubAndMask({ text: "Authorization: Bearer sk_live_99182...", zones: 1 })',
    normalResponse: {
      userInitiatedOnly: true,
      agentControlAllowed: false,
      coachStep: { index: 1, instruction: "Click Export -> Check SHA-256", executedClick: false },
    },
    altResponse: {
      redactedText: "Authorization: Bearer [REDACTED_SECRET]",
      maskedRegions: [{ label: "password-field", fill: "#0a0a0d" }],
      sparkBridgeEnabled: false,
      cloudUploadBlockedOnSensitiveWindow: true,
    },
  },
];

function ProtocolIcon({ id }: { id: PlaygroundProtocol }) {
  switch (id) {
    case "guardrails-diff":
      return <ShieldCheck className="h-4 w-4 text-[#ff7a38]" />;
    case "model-router":
      return <Cpu className="h-4 w-4 text-[#ff7a38]" />;
    case "workflows":
      return <Workflow className="h-4 w-4 text-[#ff7a38]" />;
    case "rag-knowledge":
      return <Database className="h-4 w-4 text-[#ff7a38]" />;
    case "screen-dive":
      return <Eye className="h-4 w-4 text-[#ff7a38]" />;
  }
}

export function CapabilityPlayground() {
  const [selectedId, setSelectedId] = useState<PlaygroundProtocol>("guardrails-diff");
  const matchedScenario = SCENARIOS.find((item) => item.id === selectedId) ?? SCENARIOS[0];
  const [altModeById, setAltModeById] = useState<Record<PlaygroundProtocol, boolean>>({
    "guardrails-diff": false,
    "model-router": true,
    workflows: false,
    "rag-knowledge": true,
    "screen-dive": true,
  });
  const [runCount, setRunCount] = useState(1);

  if (!matchedScenario) return null;
  const scenario = matchedScenario;
  const isAlt = altModeById[scenario.id];
  const activeInput = isAlt ? scenario.sampleInputAlt : scenario.sampleInput;
  const activeOutput = isAlt ? scenario.altResponse : scenario.normalResponse;

  function toggleScenarioMode() {
    setAltModeById((prev) => ({ ...prev, [scenario.id]: !prev[scenario.id] }));
    setRunCount((c) => c + 1);
  }

  return (
    <section className="rounded-2xl border border-[#ff5a1f]/30 bg-[#0d0d13]/90 p-6 sm:p-8">
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff7a38]">
            <Terminal className="h-3.5 w-3.5" />
            Interactive Capability Playground
          </div>
          <h2 className="mt-1.5 text-xl font-semibold text-[#f5f5f7]">
            Inspect typed contracts & simulated runtime envelopes
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setRunCount((c) => c + 1)}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ff5a1f]/45 bg-[#ff5a1f]/15 px-4 py-2 font-mono text-xs text-[#f5f5f7] transition-colors hover:bg-[#ff5a1f]"
        >
          <Play className="h-3.5 w-3.5" />
          Simulate Envelope #{runCount}
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                active
                  ? "border-[#ff5a1f]/60 bg-[#ff5a1f]/18 text-[#f5f5f7]"
                  : "border-white/[0.08] bg-[#14141d] text-[#a1a1ad] hover:border-white/20 hover:text-[#f5f5f7]",
              )}
            >
              <ProtocolIcon id={item.id} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#08080c] p-5 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#ff7a38]">
              <span>{scenario.surface}</span>
              <span className="text-white/25">·</span>
              <span className="text-[#a1a1ad]">{scenario.capability}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#d4d4dc]">
              {scenario.description}
            </p>
          </div>

          <div className="space-y-3 border-t border-white/[0.08] pt-4">
            <label className="flex cursor-pointer items-center justify-between gap-3 text-xs text-[#f5f5f7]">
              <span>{scenario.toggleLabel}</span>
              <input
                type="checkbox"
                checked={isAlt}
                onChange={toggleScenarioMode}
                className="h-4 w-4 accent-[#ff5a1f]"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setAltModeById((prev) => ({
                  ...prev,
                  [scenario.id]: scenario.defaultToggle,
                }));
                setRunCount(1);
              }}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#8c8c99] transition-colors hover:text-[#f5f5f7]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset scenario defaults
            </button>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-xl border border-white/[0.08] bg-[#07070a] p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#8c8c99]">
              <span>REQUEST INVOCATION</span>
              <span className="text-[#ff7a38]">typed IPC / V10</span>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#f5f5f7]">
              <code>{activeInput}</code>
            </pre>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#07070a] p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[#8c8c99]">
              <span className="inline-flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                SIMULATED OUTPUT
              </span>
              <span>run #{runCount}</span>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#d4d4dc]">
              <code>{JSON.stringify(activeOutput, null, 2)}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
