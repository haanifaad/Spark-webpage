"use client";

import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  ShieldCheck,
  Upload,
} from "lucide-react";
import { type DragEvent, useState } from "react";
import { formatBytes, VERIFIED_ARTIFACTS } from "@/data/releases";
import { cn } from "@/lib/utils";

type VerificationState =
  | { kind: "idle" }
  | { kind: "hashing"; fileName: string; sizeBytes: number }
  | { kind: "error"; message: string }
  | {
      kind: "done";
      sourceLabel: string;
      digest: string;
      matchedArtifact?: (typeof VERIFIED_ARTIFACTS)[number];
    };

function toHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = "";
  for (const byte of bytes) {
    hex += byte.toString(16).padStart(2, "0");
  }
  return hex;
}

export function ChecksumVerifier() {
  const [selectedId, setSelectedId] = useState(
    VERIFIED_ARTIFACTS[0]?.id ?? "win-setup-x64",
  );
  const [pastedHash, setPastedHash] = useState("");
  const [dragging, setDragging] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [state, setState] = useState<VerificationState>({ kind: "idle" });

  const selectedArtifact =
    VERIFIED_ARTIFACTS.find((a) => a.id === selectedId) ?? VERIFIED_ARTIFACTS[0];

  const osCommands = selectedArtifact
    ? [
        {
          id: "win",
          label: "PowerShell",
          cmd: `Get-FileHash .\\${selectedArtifact.fileName} -Algorithm SHA256`,
        },
        {
          id: "mac",
          label: "macOS",
          cmd: `shasum -a 256 ${selectedArtifact.fileName}`,
        },
        {
          id: "linux",
          label: "Linux",
          cmd: `sha256sum ${selectedArtifact.fileName}`,
        },
      ]
    : [];

  async function hashLocalFile(file: File) {
    if (!globalThis.crypto?.subtle) {
      setState({
        kind: "error",
        message:
          "WebCrypto SHA-256 is unavailable in this browser context. Paste your local SHA-256 output below instead.",
      });
      return;
    }

    setState({ kind: "hashing", fileName: file.name, sizeBytes: file.size });
    try {
      const buffer = await file.arrayBuffer();
      const digestBuf = await globalThis.crypto.subtle.digest("SHA-256", buffer);
      const digest = toHex(digestBuf);
      const matched = VERIFIED_ARTIFACTS.find(
        (artifact) => artifact.sha256.toLowerCase() === digest,
      );
      setState({
        kind: "done",
        sourceLabel: `${file.name} (${formatBytes(file.size)})`,
        digest,
        matchedArtifact: matched,
      });
    } catch (error) {
      setState({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Could not read file for local SHA-256 hashing.",
      });
    }
  }

  function verifyPastedDigest(value: string) {
    const normalized = value.trim().toLowerCase().replace(/^sha256:/, "").trim();
    setPastedHash(value);
    if (!normalized) {
      setState({ kind: "idle" });
      return;
    }
    if (!/^[a-f0-9]{64}$/.test(normalized)) {
      setState({
        kind: "error",
        message: "Enter a full 64-character hexadecimal SHA-256 digest.",
      });
      return;
    }
    const matched = VERIFIED_ARTIFACTS.find(
      (artifact) => artifact.sha256.toLowerCase() === normalized,
    );
    setState({
      kind: "done",
      sourceLabel: "Pasted digest",
      digest: normalized,
      matchedArtifact: matched,
    });
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void hashLocalFile(file);
  }

  async function copyCommand(id: string, cmd: string) {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(cmd);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd((cur) => (cur === id ? null : cur)), 1800);
  }

  return (
    <section className="rounded-2xl border border-white/[0.08] bg-[#0d0d13]/90 p-6 sm:p-8">
      <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff7a38]">
            <ShieldCheck className="h-3.5 w-3.5" />
            In-Browser SHA-256 Verifier
          </div>
          <h2 className="mt-1.5 text-xl font-semibold text-[#f5f5f7]">
            Verify any downloaded SPARK archive locally
          </h2>
          <p className="mt-1 text-xs text-[#a1a1ad]">
            Computed completely in-browser via WebCrypto (<code className="font-mono">crypto.subtle.digest</code>) — files never leave your machine.
          </p>
        </div>

        <label className="flex flex-col gap-1 text-xs text-[#a1a1ad]">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em]">
            Reference CLI Artifact
          </span>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-lg border border-white/15 bg-[#08080c] px-3 py-1.5 font-mono text-xs text-[#f5f5f7]"
          >
            {VERIFIED_ARTIFACTS.map((artifact) => (
              <option key={artifact.id} value={artifact.id}>
                {artifact.fileName} ({artifact.architecture})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-5 py-7 text-center transition-colors",
              dragging
                ? "border-[#ff5a1f] bg-[#ff5a1f]/12"
                : "border-white/15 bg-[#07070a] hover:border-[#ff5a1f]/50",
            )}
          >
            <Upload className="h-6 w-6 text-[#ff7a38]" />
            <span className="mt-2.5 text-sm font-medium text-[#f5f5f7]">
              Drop a downloaded installer or click to choose
            </span>
            <span className="mt-1 font-mono text-[11px] text-[#8c8c99]">
              Matches against all {VERIFIED_ARTIFACTS.length} verified v2.1.1 SHA-256 digests
            </span>
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void hashLocalFile(file);
              }}
            />
          </label>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#8c8c99]">
              Or paste terminal SHA-256 output
            </label>
            <input
              type="text"
              value={pastedHash}
              onChange={(e) => verifyPastedDigest(e.target.value)}
              placeholder="Paste 64-char hex digest (e.g. 22d20cedca9fe9ee...)"
              className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#07070a] px-3 py-2 font-mono text-xs text-[#f5f5f7] placeholder:text-[#666674] focus:border-[#ff5a1f] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#07070a] p-5 lg:col-span-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8c8c99]">
              Verification Result
            </div>

            {state.kind === "idle" && (
              <p className="mt-2 text-xs leading-relaxed text-[#a1a1ad]">
                Select a file or paste a digest to verify integrity against the v2.1.1 release manifest.
              </p>
            )}

            {state.kind === "hashing" && (
              <p className="mt-2 font-mono text-xs text-[#ff7a38]">
                Hashing {state.fileName} ({formatBytes(state.sizeBytes)}) locally...
              </p>
            )}

            {state.kind === "error" && (
              <div className="mt-2 flex items-start gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-200">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{state.message}</span>
              </div>
            )}

            {state.kind === "done" && (
              <div
                className={cn(
                  "mt-2 rounded-lg border p-3.5 text-xs",
                  state.matchedArtifact
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                    : "border-rose-500/35 bg-rose-500/10 text-rose-200",
                )}
              >
                <div className="flex items-center gap-2 font-medium">
                  {state.matchedArtifact ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>
                        Verified match: {state.matchedArtifact.fileName} (
                        {state.matchedArtifact.platform})
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                      <span>No matching v2.1.1 release artifact found for this digest.</span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 font-mono text-[11px] opacity-85 break-all">
                  {state.sourceLabel}: {state.digest}
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-white/[0.08] pt-3">
            <div className="mb-2 flex items-center gap-1.5 font-mono text-[11px] text-[#8c8c99]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#ff7a38]" />
              Terminal verification commands
            </div>
            <div className="space-y-2">
              {osCommands.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#0c0c12] px-2.5 py-1.5"
                >
                  <code className="truncate font-mono text-[11px] text-[#d4d4dc]">
                    <span className="text-[#8c8c99]">{item.label}: </span>
                    {item.cmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => void copyCommand(item.id, item.cmd)}
                    className="inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] text-[#a1a1ad] hover:bg-white/10 hover:text-[#f5f5f7]"
                  >
                    {copiedCmd === item.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
