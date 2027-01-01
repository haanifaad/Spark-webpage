import { ArrowUpRight, BookOpen, Cpu, Server, Shield, Terminal } from "lucide-react";
import { RouteScaffold } from "@/components/layout/RouteScaffold";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { PRODUCT } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Docs",
  description:
    "Architecture, installation, SHA-256 verification, Screen Dive, and self-hosted Docker documentation for SPARK 2.0.",
  path: "/docs",
});

const REPO_DOCS = [
  {
    title: "Architecture Overview",
    path: "docs/ARCHITECTURE.md",
    summary: "Electron main, backend SQLite store, context-isolated preload bridge, and SolidJS renderer boundaries.",
  },
  {
    title: "Distribution & Signing Guide",
    path: "docs/SPARK-DISTRIBUTION-GUIDE.md",
    summary: "Workflows, platform packaging, installation steps, and configuring Android/Apple signing secrets.",
  },
  {
    title: "Release Matrix (v2.1.1)",
    path: "docs/SPARK-RELEASE-MATRIX.md",
    summary: "Exact byte sizes, SHA-256 hashes, signing status, and CI verification scope for every platform.",
  },
  {
    title: "Platform Source Inventory",
    path: "docs/SPARK-PLATFORM-SOURCE-INVENTORY.md",
    summary: "Read-only audit of all 16 platforms and integrations in the SPARK 2.0 repository.",
  },
  {
    title: "Self-Hosting Guide",
    path: "docs/self-hosting.md",
    summary: "Running the self-hosted Signal/coturn stack and Docker server container.",
  },
  {
    title: "Screen Dive Companion",
    path: "screen-dive/README.md",
    summary: "Standalone visual desktop companion architecture, native C# engine, and extension SDK.",
  },
];

export default function DocsPage() {
  return (
    <RouteScaffold
      eyebrow="Documentation"
      title="Architecture, installation, and setup guides."
      description="Verified technical documentation pulled directly from the SPARK 2.0 repository — covering desktop installation, checksum verification, self-hosted Docker, and core system architecture."
      status="available"
    >
      <Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          <SpotlightCard>
            <div className="flex items-center gap-2.5 text-[#ff7a38]">
              <Terminal className="h-4 w-4" />
              <span className="font-mono text-xs tracking-wider uppercase">
                Windows 10/11 (x64)
              </span>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-[#f5f5f7]">
              Install & Verify Checksum
            </h2>
            <p className="mt-2 text-sm text-[#a1a1ad]">
              Download <code className="font-mono text-[#f5f5f7]">SPARK-Setup-x64.exe</code> (or{" "}
              <code className="font-mono text-[#f5f5f7]">SPARK-Portable-x64.exe</code>), then verify its
              SHA-256 digest in PowerShell before launching:
            </p>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#07070a] p-4 font-mono text-xs leading-relaxed text-[#f5f5f7]">
              {`Get-FileHash .\\SPARK-Setup-x64.exe -Algorithm SHA256
# Expected (v2.1.1, commit 3b7de28):
# 22d20cedca9fe9ee40a05bf16fb2e66878ed5a9654b5f2feeb73d894f8bd09f9`}
            </pre>
            <p className="mt-3 text-xs text-[#8c8c99]">
              Binaries are currently unsigned; Windows SmartScreen may prompt
              &ldquo;More info &rarr; Run anyway&rdquo;.
            </p>
          </SpotlightCard>

          <SpotlightCard>
            <div className="flex items-center gap-2.5 text-[#ff7a38]">
              <Cpu className="h-4 w-4" />
              <span className="font-mono text-xs tracking-wider uppercase">
                macOS 13+ & Linux
              </span>
            </div>
            <h2 className="mt-3 text-lg font-semibold text-[#f5f5f7]">
              First-Launch Commands
            </h2>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#07070a] p-4 font-mono text-xs leading-relaxed text-[#f5f5f7]">
              {`# macOS (unsigned / un-notarized DMG)
xattr -dr com.apple.quarantine /Applications/SPARK.app

# Linux x64 / ARM64 (requires fuse3 / fusermount3)
chmod +x SPARK-Linux-*.AppImage
./SPARK-Linux-*.AppImage`}
            </pre>
            <p className="mt-3 text-xs text-[#8c8c99]">
              Linux ARM64 builds exclude the optional Remote Desktop runtime (not published for ARM64 in{" "}
              <code className="font-mono">native-runtime.lock.json</code>).
            </p>
          </SpotlightCard>
        </div>
      </Reveal>

      <Reveal>
        <SpotlightCard>
          <div className="flex items-center gap-2.5 text-[#ff7a38]">
            <Server className="h-4 w-4" />
            <span className="font-mono text-xs tracking-wider uppercase">
              Self-Hosted Docker & Extensions
            </span>
          </div>
          <div className="mt-4 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-base font-medium text-[#f5f5f7]">
                Linux x64 Docker Image
              </h3>
              <pre className="mt-3 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#07070a] p-4 font-mono text-xs leading-relaxed text-[#f5f5f7]">
                {`docker load -i SPARK-Docker-linux-x64.tar.gz
docker compose -f SPARK-docker-compose.yaml up -d`}
              </pre>
            </div>
            <div className="space-y-3 text-sm text-[#a1a1ad]">
              <h3 className="text-base font-medium text-[#f5f5f7]">
                Browser & Obsidian Extensions
              </h3>
              <p>
                <strong className="text-[#f5f5f7]">Chrome MV3 Extension:</strong> Unzip{" "}
                <code className="font-mono text-xs text-[#f5f5f7]">SPARK-Chrome-Extension.zip</code>,
                visit <code className="font-mono text-xs text-[#f5f5f7]">chrome://extensions</code>,
                enable Developer mode, and click <em>Load unpacked</em>.
              </p>
              <p>
                <strong className="text-[#f5f5f7]">Obsidian Plugin:</strong> Unzip{" "}
                <code className="font-mono text-xs text-[#f5f5f7]">SPARK-Obsidian-Plugin.zip</code>{" "}
                into <code className="font-mono text-xs text-[#f5f5f7]">&lt;vault&gt;/.obsidian/plugins/openbot/</code>{" "}
                and enable it in Obsidian Community Plugins.
              </p>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      <Reveal>
        <SpotlightCard>
          <div className="flex items-center gap-2.5 text-[#ff7a38]">
            <Shield className="h-4 w-4" />
            <span className="font-mono text-xs tracking-wider uppercase">
              System Architecture
            </span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#07070a] p-5 font-mono text-xs leading-relaxed text-[#d4d4dc]">
            {`Electron main (src/main)
├── local Codex App Server process over stdio JSONL
├── local CLI / ACP provider processes (Claude, Grok, OpenCode, Gemini, Cursor, etc.)
├── SQLite event log & read projections (openbot.db via node:sqlite, migrations through v90)
├── typed IPC handlers + local Team API + user-only Screen Dive bridge
└── sandboxed WebContentsView browser host
    ↕ context-isolated preload bridge (IPC_ENDPOINTS)
SolidJS renderer (src/renderer) + shared UI (@spark/ui)

Companion Clients & Self-Hosted Plane
├── screen-dive/ (standalone visual desktop companion + C# native engine)
├── apps/web, apps/mobile (Expo SDK 58 + Wear OS + watchOS), apps/obsidian-plugin, apps/browser-extension
└── remote/ (self-hosted Signal + coturn relay via Docker Compose)`}
          </pre>
        </SpotlightCard>
      </Reveal>

      <Reveal>
        <div className="flex items-center gap-2.5 text-[#ff7a38]">
          <BookOpen className="h-4 w-4" />
          <span className="font-mono text-xs tracking-wider uppercase">
            Source Repository Documentation
          </span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REPO_DOCS.map((doc) => (
            <a
              key={doc.path}
              href={`${PRODUCT.repositoryUrl}/blob/main/${doc.path}`}
              target="_blank"
              rel="noreferrer"
              className="group rounded-2xl border border-white/[0.08] bg-[#0e0e13]/80 p-5 transition-colors hover:border-[#ff5a1f]/40"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#ff7a38]">
                  {doc.path}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#8c8c99] transition-colors group-hover:text-[#ff7a38]" />
              </div>
              <h3 className="mt-2.5 text-base font-medium text-[#f5f5f7]">
                {doc.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#a1a1ad]">
                {doc.summary}
              </p>
            </a>
          ))}
        </div>
      </Reveal>
    </RouteScaffold>
  );
}
