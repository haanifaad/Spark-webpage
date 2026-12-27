"use client";

import { ArrowUpRight, Download, Monitor } from "lucide-react";
import { useEffect, useState } from "react";
import { formatBytes, VERIFIED_ARTIFACTS } from "@/data/releases";

type DetectedOs = "windows" | "mac-arm64" | "mac-x64" | "linux";

function detectOs(): DetectedOs {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("mac os") || ua.includes("macintosh")) {
    return ua.includes("intel") ? "mac-x64" : "mac-arm64";
  }
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "windows";
}

const OS_TO_ARTIFACT_ID: Record<DetectedOs, string> = {
  windows: "win-setup-x64",
  "mac-arm64": "mac-arm64-dmg",
  "mac-x64": "mac-x64-dmg",
  linux: "linux-x64-appimage",
};

const OS_LABELS: Record<DetectedOs, string> = {
  windows: "Windows (.exe)",
  "mac-arm64": "macOS Apple Silicon (.dmg)",
  "mac-x64": "macOS Intel (.dmg)",
  linux: "Linux (.AppImage)",
};

export function RecommendedDownload() {
  const [os, setOs] = useState<DetectedOs>("windows");

  useEffect(() => {
    setOs(detectOs());
  }, []);

  const primary =
    VERIFIED_ARTIFACTS.find((a) => a.id === OS_TO_ARTIFACT_ID[os]) ??
    VERIFIED_ARTIFACTS[0];
  const alternatives = (Object.keys(OS_TO_ARTIFACT_ID) as DetectedOs[])
    .filter((k) => k !== os)
    .map((k) => ({
      key: k,
      label: OS_LABELS[k],
      artifact: VERIFIED_ARTIFACTS.find((a) => a.id === OS_TO_ARTIFACT_ID[k]),
    }))
    .filter((x) => x.artifact);

  if (!primary) return null;

  return (
    <div className="rounded-2xl border border-[#ff5a1f]/35 bg-[#120e0d] p-5 sm:p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff7a38]">
            <Monitor className="h-3.5 w-3.5" />
            Recommended for your system
          </div>
          <h2 className="mt-2 text-2xl font-semibold text-[#f5f5f7]">
            Download for {OS_LABELS[os]}
          </h2>
          <p className="mt-1 font-mono text-xs text-[#a1a1ad]">
            {primary.fileName} · {formatBytes(primary.sizeBytes)} ·{" "}
            {primary.signingStatus}
          </p>
        </div>

        <a
          href={primary.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ff5a1f] px-6 py-3 text-sm font-medium text-white shadow-[0_0_28px_rgba(255,90,31,0.34)] transition-colors hover:bg-[#ff7a38]"
        >
          <Download className="h-4 w-4" />
          Download {primary.fileName}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.08] pt-3 text-xs text-[#a1a1ad]">
        <span>Also available:</span>
        {alternatives.map((alt) => (
          <a
            key={alt.key}
            href={alt.artifact!.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[#f5f5f7] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#ff7a38] hover:decoration-[#ff7a38]"
          >
            {alt.label}
            <ArrowUpRight className="h-3 w-3" />
          </a>
        ))}
      </div>
    </div>
  );
}
