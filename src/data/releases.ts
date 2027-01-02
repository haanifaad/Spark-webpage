import type { FeatureStatus } from "./site";

export type ArtifactCategory =
  | "desktop"
  | "mobile"
  | "extensions"
  | "self-hosted";

export interface ReleaseArtifact {
  id: string;
  category: ArtifactCategory;
  platform: string;
  architecture: string;
  fileName: string;
  sizeBytes: number;
  sha256: string;
  signingStatus: string;
  status: FeatureStatus;
  url: string;
  buildRef: string;
  notes?: string;
}

export interface PreviousReleaseSummary {
  tag: string;
  title: string;
  releaseUrl: string;
  checksumsUrl: string;
  assetCount: number;
  latestCommit: string;
  highlights: string[];
  artifacts: Array<{
    platform: string;
    fileName: string;
    sizeBytes: number;
    sha256: string;
    url: string;
    notes?: string;
  }>;
}

export const LATEST_RELEASE = {
  tag: "v2.1.2",
  title: "SPARK 2.1 Legacy (v2.1.2) — Multi-Platform Release",
  releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.2",
  checksumsUrl:
    "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SHA256SUMS.txt",
  verifiedCount: 24,
  latestCommit: "169c4e2",
} as const;

export const PREVIOUS_RELEASES: PreviousReleaseSummary[] = [
  {
    tag: "v2.1.1",
    title: "SPARK v2.1.1 — Multi-Platform Release",
    releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.1",
    checksumsUrl:
      "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SHA256SUMS.txt",
    assetCount: 24,
    latestCommit: "3b7de28",
    highlights: [
      "Added persistent Boss Bot conversations for creating bots and channels and delegating tasks.",
      "Added role-gated remote Projects and Boss Bot access through connected SPARK hosts.",
      "Hardened backup and integration secret handling with asynchronous secure storage and improved project navigation.",
    ],
    artifacts: [
      {
        platform: "Windows 10/11 (x64)",
        fileName: "SPARK-Setup-x64.exe",
        sizeBytes: 381563501,
        sha256: "22d20cedca9fe9ee40a05bf16fb2e66878ed5a9654b5f2feeb73d894f8bd09f9",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Setup-x64.exe",
      },
      {
        platform: "Windows 10/11 Portable (x64)",
        fileName: "SPARK-Portable-x64.exe",
        sizeBytes: 346891011,
        sha256: "73142edcdb06b056650214b192a0b0000eb4bd6b49d4615cf87b8225a21fc8f9",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Portable-x64.exe",
      },
      {
        platform: "macOS 13+ (Apple Silicon)",
        fileName: "SPARK-macOS-arm64.dmg",
        sizeBytes: 315891053,
        sha256: "fcf2d740102fb9bae24b14af2f6f3645f7eaa51d8426b37e30861154b56eab3f",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-macOS-arm64.dmg",
      },
      {
        platform: "Linux (x64)",
        fileName: "SPARK-Linux-x64.AppImage",
        sizeBytes: 295628659,
        sha256: "aae83f66e29f3833956c3a79fcfff9178e86548339da90334462ab022bbf712d",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Linux-x64.AppImage",
      },
      {
        platform: "iOS / iPadOS / watchOS (Simulator)",
        fileName: "SPARK-iOS-Simulator-unsigned.zip",
        sizeBytes: 137603916,
        sha256: "f1af10889b0ffb6f6a8b76d794dc2e38c647e303235cfa4d4602551248338e08",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-iOS-Simulator-unsigned.zip",
      },
    ],
  },
  {
    tag: "v2.1.0",
    title: "SPARK v2.1.0 — Multi-Platform Release",
    releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.0",
    checksumsUrl:
      "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SHA256SUMS.txt",
    assetCount: 27,
    latestCommit: "ab9ba31",
    highlights: [
      "Added Boss Bot project orchestration (0096-boss-bot.ts), non-overridable safety matrix, task state machine, and verification gates.",
      "Added Projects Core & Intelligence (0094, 0095), OpenMausBot SQLite persistence (0093), and Screen Dive security hardening.",
      "Added bundled in-app What's New notes for 2.1.0 across English and all 16 translated locales.",
    ],
    artifacts: [
      {
        platform: "Windows 10/11 (x64)",
        fileName: "SPARK-Setup-x64.exe",
        sizeBytes: 381518891,
        sha256: "3c97cb852e53830d607c38bd8d1ba5ee4ff1b4ca26d5ebd18fa548e3f16f018c",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Setup-x64.exe",
      },
      {
        platform: "Android (universal, testing)",
        fileName: "SPARK-Android-testing.apk",
        sizeBytes: 411010896,
        sha256: "3462b293909d18662cf1687b441c681e53073954d3b5a4cfc30f3303dd57e7af",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Android-testing.apk",
        notes: "Carried forward for v2.1.2 (Android Gradle build timed out during v2.1.2).",
      },
      {
        platform: "Wear OS (universal, testing)",
        fileName: "SPARK-WearOS-testing.apk",
        sizeBytes: 4671987,
        sha256: "628e0c2cc3d14e67036d433976a1ba1ba37abafff875bfb5fe6dd679aa2dce43",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-WearOS-testing.apk",
      },
    ],
  },
  {
    tag: "v2.0.2",
    title: "SPARK v2.0.2 — Multi-Platform Release",
    releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.2",
    checksumsUrl:
      "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SHA256SUMS.txt",
    assetCount: 28,
    latestCommit: "cacf374",
    highlights: [
      "Smart Inbox, Workspace Turn Diff, Guardrails Audit, Local FTS5 Knowledge, and CRM Kanban wired across backend engines and UI.",
      "Added SPARK Features integration and Screen Dive PII/secret auto-redaction pipeline.",
      "Fixed screen-dive Electron postinstall in Windows CI and isolated DatabaseSync scopes in backup.test.ts for reliable atomic SQLite restore.",
    ],
    artifacts: [
      {
        platform: "Windows 10/11 (x64)",
        fileName: "SPARK-Setup-x64.exe",
        sizeBytes: 381427716,
        sha256: "88b26184811e3030a2835e6a5ae8e07cd21c31e4925896f73a77691421ec8585",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Setup-x64.exe",
      },
      {
        platform: "Windows 10/11 Portable (x64)",
        fileName: "SPARK-Portable-x64.exe",
        sizeBytes: 346756202,
        sha256: "50672d0afc27612c270289bc5b5a531f73b7aecf970d3a3d7fef38e9210e7a22",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Portable-x64.exe",
      },
      {
        platform: "iOS / iPadOS / watchOS (Simulator)",
        fileName: "SPARK-iOS-Simulator-unsigned.zip",
        sizeBytes: 137570345,
        sha256: "22e0d24934ad0c68d261fea1665b6eadd428af40e5271d2356de2faead9206f8",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-iOS-Simulator-unsigned.zip",
      },
    ],
  },
  {
    tag: "v2.0.1",
    title: "SPARK v2.0.1 — Multi-Platform Release",
    releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.1",
    checksumsUrl:
      "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SHA256SUMS.txt",
    assetCount: 27,
    latestCommit: "4f56d71",
    highlights: [
      "Windows x64 NSIS installer & portable executable rebuilt on commit 4f56d71 with Screen Dive built & tested from canonical source (16/16 Screen Dive tests passing).",
      "Wired owner/admin-only Screen Dive remote control API (screen-dive-v1) for SPARK mobile and Encrypted Backup Settings UI (Plan 026).",
      "Completed OpenBot -> SPARK rebrand across mobile deep links (spark://), watchOS/Wear OS companion apps, Auth API i18n keys, browser extension, Obsidian plugin, and status app.",
    ],
    artifacts: [
      {
        platform: "Windows 10/11 (x64)",
        fileName: "SPARK-Setup-x64.exe",
        sizeBytes: 279940417,
        sha256: "a69e45878bb1df9532582d826d9e6eb8e3005ad4598b6e540a5ee97270920dc4",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Setup-x64.exe",
      },
      {
        platform: "macOS 13+ (Apple Silicon)",
        fileName: "SPARK-macOS-arm64.dmg",
        sizeBytes: 315602971,
        sha256: "32b2ee60710a4e3dc873d497e5e2ea27ab287735b7ead588267aca024edc5dd6",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-arm64.dmg",
      },
    ],
  },
  {
    tag: "v2.0.0",
    title: "SPARK 2.0 — Initial Multi-Platform Release",
    releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.0",
    checksumsUrl:
      "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SHA256SUMS.txt",
    assetCount: 28,
    latestCommit: "362f901",
    highlights: [
      "First official SPARK 2.0 multi-platform distribution (Windows x64 NSIS & Portable, macOS ARM64 & Intel x64, Linux x64 & ARM64 AppImage, Android & Wear OS testing builds, iOS Simulator bundle, Chrome Extension, Obsidian Plugin, Web/Landing/Status bundles, and Docker image).",
      "Windows x64 installer rebuilt on commit 362f901 bundling the initial Screen Dive runtime and SPARK UI branding fixes.",
      "Fixed Windows EPERM atomic SQLite swap issue in src/backend/backup/backup-restore.ts.",
    ],
    artifacts: [
      {
        platform: "Windows 10/11 (x64)",
        fileName: "SPARK-Setup-x64.exe",
        sizeBytes: 279942040,
        sha256: "ec2ae976423409842f3472b8ed561801b0a00484fc3bd3b8bffe5f92507600da",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Setup-x64.exe",
      },
    ],
  },
];

export const VERIFIED_ARTIFACTS: ReleaseArtifact[] = [
  {
    id: "win-setup-x64",
    category: "desktop",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Setup-x64.exe",
    sizeBytes: 381622507,
    sha256: "eb50d2e5b78787d804b84be27debc3f7abf012f796367e5b4ba4253f313ed0c6",
    signingStatus: "Unsigned NSIS installer",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Setup-x64.exe",
    buildRef: "commit 169c4e2 · run 53279635539",
    notes: "SPARK 2.1 Legacy: Live LLM Boss Bot orchestration, real approval executors, 50 remote Projects/Boss Bot routes, Screen Dive vision protection & diagnostics, and What's New notes (16 locales).",
  },
  {
    id: "win-portable-x64",
    category: "desktop",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Portable-x64.exe",
    sizeBytes: 346942224,
    sha256: "319ccbcfb1314d2852ba17a2c74f23fcdf8219fa2bdbbb1d90730630170b8dd7",
    signingStatus: "Unsigned portable executable",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Portable-x64.exe",
    buildRef: "commit 169c4e2 · run 53279635539",
  },
  {
    id: "mac-x64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.dmg",
    sizeBytes: 325214544,
    sha256: "7c9d453a4502a1a44aefe68c448fc4e4bcc1421ed93845cf0486407670c00633",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-macOS-x64.dmg",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "mac-x64-zip",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.zip",
    sizeBytes: 315297557,
    sha256: "e8b10e4bf9149bb4b089d4b5b2b3b619454765eec32f238c3922eba2abc51f8a",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-macOS-x64.zip",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "mac-arm64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.dmg",
    sizeBytes: 315968123,
    sha256: "4e19ec8b07774fdda0a3f8aa43fb9043c608a61c3394138163988662109323e8",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-macOS-arm64.dmg",
    buildRef: "commit 169c4e2 · run 53279635515",
    notes: "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch.",
  },
  {
    id: "mac-arm64-zip",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.zip",
    sizeBytes: 306190809,
    sha256: "d8bd281b5261f26983f5873780b3f37b5cb90ca8f7daf6ddebcd0d0140b762b6",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-macOS-arm64.zip",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "linux-x64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "x64",
    fileName: "SPARK-Linux-x64.AppImage",
    sizeBytes: 295702730,
    sha256: "1e57873fefd048cfe32332925cd7b5ce9eeb8358101ea0103d5aefebd26182cc",
    signingStatus: "Unsigned AppImage (fuse3)",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Linux-x64.AppImage",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "linux-arm64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "arm64",
    fileName: "SPARK-Linux-arm64.AppImage",
    sizeBytes: 227457113,
    sha256: "4adc7549d879a7051bac39c1965aafbaa2e48ace228427ac8a0075f10d6fe646",
    signingStatus: "Unsigned AppImage (no Remote Desktop runtime)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Linux-arm64.AppImage",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "android-apk",
    category: "mobile",
    platform: "Android (v2.1.0)",
    architecture: "universal",
    fileName: "SPARK-Android-testing.apk",
    sizeBytes: 411010896,
    sha256: "3462b293909d18662cf1687b441c681e53073954d3b5a4cfc30f3303dd57e7af",
    signingStatus: "Testing build (from v2.1.0; no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Android-testing.apk",
    buildRef: "v2.1.0 · commit ab9ba31 · run 52770515542",
    notes: "Gradle build timed out during v2.1.2; download links to the latest verified v2.1.0 testing build.",
  },
  {
    id: "android-aab",
    category: "mobile",
    platform: "Android (v2.1.0)",
    architecture: "universal",
    fileName: "SPARK-Android-testing.aab",
    sizeBytes: 272364926,
    sha256: "d31e2044e41ff74ae5cd01ec691551221e3f49352fac0405a8dab5f43371ae80",
    signingStatus: "Testing bundle (from v2.1.0; no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Android-testing.aab",
    buildRef: "v2.1.0 · commit ab9ba31 · run 52770515542",
  },
  {
    id: "wearos-apk",
    category: "mobile",
    platform: "Wear OS (v2.1.0)",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.apk",
    sizeBytes: 4671987,
    sha256: "628e0c2cc3d14e67036d433976a1ba1ba37abafff875bfb5fe6dd679aa2dce43",
    signingStatus: "Testing build (from v2.1.0; no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-WearOS-testing.apk",
    buildRef: "v2.1.0 · commit ab9ba31 · run 52770515542",
  },
  {
    id: "wearos-aab",
    category: "mobile",
    platform: "Wear OS (v2.1.0)",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.aab",
    sizeBytes: 5850619,
    sha256: "8fcfeb28f967fe32588ae751fae98aaea2516e8407b8c445b164226d34872b69",
    signingStatus: "Testing bundle (from v2.1.0; no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-WearOS-testing.aab",
    buildRef: "v2.1.0 · commit ab9ba31 · run 52770515542",
  },
  {
    id: "ios-simulator",
    category: "mobile",
    platform: "iOS / iPadOS / watchOS",
    architecture: "simulator",
    fileName: "SPARK-iOS-Simulator-unsigned.zip",
    sizeBytes: 137607104,
    sha256: "a70014628a35566f63af5c80a4c1403158d2483f9efa990239cfd0229ab60769",
    signingStatus: "Unsigned Simulator bundle (Xcode 26)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-iOS-Simulator-unsigned.zip",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "chrome-ext",
    category: "extensions",
    platform: "Chrome Extension (MV3)",
    architecture: "browser",
    fileName: "SPARK-Chrome-Extension.zip",
    sizeBytes: 12106740,
    sha256: "4999ac2b2d9a40ce5e435291f057b33eeb28f6e8ac55af3d93f2184b5c4244b0",
    signingStatus: "Unpacked MV3 zip archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Chrome-Extension.zip",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "obsidian-plugin",
    category: "extensions",
    platform: "Obsidian Plugin",
    architecture: "js",
    fileName: "SPARK-Obsidian-Plugin.zip",
    sizeBytes: 469445,
    sha256: "bdf21a3e667bc8016d195cef8ff0816a272db506225f9d19f69e0adafcd8407f",
    signingStatus: "Community plugin zip",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Obsidian-Plugin.zip",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "docker-linux-x64",
    category: "self-hosted",
    platform: "Self-Hosted Docker",
    architecture: "linux/amd64",
    fileName: "SPARK-Docker-linux-x64.tar.gz",
    sizeBytes: 703445833,
    sha256: "939df40ac10d5d84dd2f9c37639aff5be44161fddc0b14609f8aa22e49473e5b",
    signingStatus: "Docker image archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Docker-linux-x64.tar.gz",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "docker-compose",
    category: "self-hosted",
    platform: "Docker Compose Config",
    architecture: "yaml",
    fileName: "SPARK-docker-compose.yaml",
    sizeBytes: 285,
    sha256: "ee9a5ce9e647e141b6332bb8f232a2cc221cfb7a1553eb0ed640894bc843a0a1",
    signingStatus: "Compose configuration file",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-docker-compose.yaml",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "web-bundle",
    category: "self-hosted",
    platform: "Web App Bundle",
    architecture: "static",
    fileName: "SPARK-Web-Bundle.tar.gz",
    sizeBytes: 26969942,
    sha256: "8c6cb15776d720a4f0a8d1b4113cf78f96718483a178b68a0182d9b80375d058",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Web-Bundle.tar.gz",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "landing-bundle",
    category: "self-hosted",
    platform: "Landing Site Bundle",
    architecture: "static",
    fileName: "SPARK-Landing-Bundle.tar.gz",
    sizeBytes: 236825036,
    sha256: "e80aeea171fb9cd7e7bdb9f9b8b9e99fb3820fb1c1ab2118bfb3219720fe28f2",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Landing-Bundle.tar.gz",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
  {
    id: "status-bundle",
    category: "self-hosted",
    platform: "Status App Bundle",
    architecture: "static",
    fileName: "SPARK-Status-Bundle.tar.gz",
    sizeBytes: 600904,
    sha256: "1484fa19608039d1566ed9176d9752b8e0c7d0d10219df9e18255b8865a77e13",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.2/SPARK-Status-Bundle.tar.gz",
    buildRef: "commit 169c4e2 · run 53279635515",
  },
];

export const CATEGORY_LABELS: Record<ArtifactCategory, string> = {
  desktop: "Desktop Installers",
  mobile: "Mobile & Wearables",
  extensions: "Browser & Plugins",
  "self-hosted": "Web & Self-Hosted Docker",
};

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
