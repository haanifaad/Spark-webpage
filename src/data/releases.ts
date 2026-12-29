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
  tag: "v2.0.2",
  title: "SPARK v2.0.2 — Multi-Platform Release",
  releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.2",
  checksumsUrl:
    "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SHA256SUMS.txt",
  verifiedCount: 28,
  latestCommit: "cacf374",
} as const;

export const PREVIOUS_RELEASES: PreviousReleaseSummary[] = [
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
        platform: "Windows 10/11 Portable (x64)",
        fileName: "SPARK-Portable-x64.exe",
        sizeBytes: 254085141,
        sha256: "814bdc073cdb8104d8a5fd891a29ab266466b2b7e80827c89aa1df95ab5d7701",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Portable-x64.exe",
      },
      {
        platform: "macOS 13+ (Apple Silicon)",
        fileName: "SPARK-macOS-arm64.dmg",
        sizeBytes: 315602971,
        sha256: "32b2ee60710a4e3dc873d497e5e2ea27ab287735b7ead588267aca024edc5dd6",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-arm64.dmg",
      },
      {
        platform: "Linux (x64)",
        fileName: "SPARK-Linux-x64.AppImage",
        sizeBytes: 295354230,
        sha256: "0b674b8e7c8987c31dda2cb837ea4da2614206583aeefe28555297fe49e9ef24",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Linux-x64.AppImage",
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
      {
        platform: "Windows 10/11 Portable (x64)",
        fileName: "SPARK-Portable-x64.exe",
        sizeBytes: 254050293,
        sha256: "d247e405ac3f9f85c8c85e5e4970b7cb25809e8802217d3ab12032f99549c858",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Portable-x64.exe",
      },
      {
        platform: "iOS / iPadOS / watchOS (Simulator)",
        fileName: "SPARK-iOS-Simulator-unsigned.zip",
        sizeBytes: 137467752,
        sha256: "90d98832c0d10a616dbedd9d75393d2202c2478baa110495d9252a9598402746",
        url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-iOS-Simulator-unsigned.zip",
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
    sizeBytes: 381427716,
    sha256: "88b26184811e3030a2835e6a5ae8e07cd21c31e4925896f73a77691421ec8585",
    signingStatus: "Unsigned NSIS installer",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Setup-x64.exe",
    buildRef: "commit cacf374 · run 52524119439",
    notes: "Includes Smart Inbox, Workspace Turn Diff, Guardrails Audit, Local FTS5 Knowledge, CRM Kanban, Screen Dive PII redactor, and Encrypted Backup.",
  },
  {
    id: "win-portable-x64",
    category: "desktop",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Portable-x64.exe",
    sizeBytes: 346756202,
    sha256: "50672d0afc27612c270289bc5b5a531f73b7aecf970d3a3d7fef38e9210e7a22",
    signingStatus: "Unsigned portable executable",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Portable-x64.exe",
    buildRef: "commit cacf374 · run 52524119439",
  },
  {
    id: "mac-x64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.dmg",
    sizeBytes: 324957656,
    sha256: "8e9129a96df540071a584e5927b32b3359c6a9fcc4eb96d7330eac68f5346553",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-macOS-x64.dmg",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "mac-x64-zip",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.zip",
    sizeBytes: 315050253,
    sha256: "e64d07a7c0affe68a4cf01e3209bc9ac6add7059a0c385140b749e883df9e038",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-macOS-x64.zip",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "mac-arm64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.dmg",
    sizeBytes: 315702987,
    sha256: "9acd454bf7efc7b805a367181b94fcbf84ac48b3732423379b69599eeafb478b",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-macOS-arm64.dmg",
    buildRef: "commit cca2f4d · run 52432919855",
    notes: "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch.",
  },
  {
    id: "mac-arm64-zip",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.zip",
    sizeBytes: 305943486,
    sha256: "317329c457e1157ac953642453220220c1997b9876bdabd0b45aef1779f0fa7c",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-macOS-arm64.zip",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "linux-x64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "x64",
    fileName: "SPARK-Linux-x64.AppImage",
    sizeBytes: 295448746,
    sha256: "2b3f06c07da66d934dac613c7833ece88b0abcc79a3d9c60cba33bbe9519f78a",
    signingStatus: "Unsigned AppImage (fuse3)",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Linux-x64.AppImage",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "linux-arm64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "arm64",
    fileName: "SPARK-Linux-arm64.AppImage",
    sizeBytes: 227202925,
    sha256: "f7246b6db50fde263d1c089f4693cf3e39d3f106876809842ae14b058be30c69",
    signingStatus: "Unsigned AppImage (no Remote Desktop runtime)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Linux-arm64.AppImage",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "android-apk",
    category: "mobile",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.apk",
    sizeBytes: 410967616,
    sha256: "520a7dca2f9ff1844b2f2bbe8f6da908b28bb48b88d8b6ba11782aa593811d44",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Android-testing.apk",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "android-aab",
    category: "mobile",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.aab",
    sizeBytes: 272341989,
    sha256: "c11f3c2585a25bad15a66f8527b254f5935f953564f4c9b3f7945059970e95fa",
    signingStatus: "Testing bundle (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Android-testing.aab",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "wearos-apk",
    category: "mobile",
    platform: "Wear OS",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.apk",
    sizeBytes: 4671987,
    sha256: "ce6daf0348a8031f6e6e6d91419cd417a7d46383e5cc70453e87c3c3ed809c78",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-WearOS-testing.apk",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "wearos-aab",
    category: "mobile",
    platform: "Wear OS",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.aab",
    sizeBytes: 5850619,
    sha256: "8fcfeb28f967fe32588ae751fae98aaea2516e8407b8c445b164226d34872b69",
    signingStatus: "Testing bundle (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-WearOS-testing.aab",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "ios-simulator",
    category: "mobile",
    platform: "iOS / iPadOS / watchOS",
    architecture: "simulator",
    fileName: "SPARK-iOS-Simulator-unsigned.zip",
    sizeBytes: 137570345,
    sha256: "22e0d24934ad0c68d261fea1665b6eadd428af40e5271d2356de2faead9206f8",
    signingStatus: "Unsigned Simulator bundle (Xcode 26)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-iOS-Simulator-unsigned.zip",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "chrome-ext",
    category: "extensions",
    platform: "Chrome Extension (MV3)",
    architecture: "browser",
    fileName: "SPARK-Chrome-Extension.zip",
    sizeBytes: 12105577,
    sha256: "32c090e63425c830aaef77cda27814c1deb524f97fec21aab379b8031b31c959",
    signingStatus: "Unpacked MV3 zip archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Chrome-Extension.zip",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "obsidian-plugin",
    category: "extensions",
    platform: "Obsidian Plugin",
    architecture: "js",
    fileName: "SPARK-Obsidian-Plugin.zip",
    sizeBytes: 467657,
    sha256: "3a458a3e6d2ac1958ed3283f1c38b8a1490e93ccf00166d8904261b3987f9809",
    signingStatus: "Community plugin zip",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Obsidian-Plugin.zip",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "docker-linux-x64",
    category: "self-hosted",
    platform: "Self-Hosted Docker",
    architecture: "linux/amd64",
    fileName: "SPARK-Docker-linux-x64.tar.gz",
    sizeBytes: 703089070,
    sha256: "c84fa48629632819aabcacdcf915db3205d58f70131ce51c71faaa77dba603b2",
    signingStatus: "Docker image archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Docker-linux-x64.tar.gz",
    buildRef: "commit cca2f4d · run 52432919855",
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
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-docker-compose.yaml",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "web-bundle",
    category: "self-hosted",
    platform: "Web App Bundle",
    architecture: "static",
    fileName: "SPARK-Web-Bundle.tar.gz",
    sizeBytes: 26929155,
    sha256: "85b8e31a73b9064ed1da3ea3a5f3bcbe08f6f11d7452b1fb071f6e5558bf93e2",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Web-Bundle.tar.gz",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "landing-bundle",
    category: "self-hosted",
    platform: "Landing Site Bundle",
    architecture: "static",
    fileName: "SPARK-Landing-Bundle.tar.gz",
    sizeBytes: 236863216,
    sha256: "714b856b476c31c12ef3ad5d24c97d9b4f981508c007d022b4b4c33dc62ff334",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Landing-Bundle.tar.gz",
    buildRef: "commit cca2f4d · run 52432919855",
  },
  {
    id: "status-bundle",
    category: "self-hosted",
    platform: "Status App Bundle",
    architecture: "static",
    fileName: "SPARK-Status-Bundle.tar.gz",
    sizeBytes: 602100,
    sha256: "82731184834bd3a51ec2191dc85a8c9492ee3a0843b3841bf48fb841e26e38e9",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Status-Bundle.tar.gz",
    buildRef: "commit cca2f4d · run 52432919855",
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
