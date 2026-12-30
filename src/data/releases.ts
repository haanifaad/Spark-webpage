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
  tag: "v2.1.0",
  title: "SPARK v2.1.0 — Multi-Platform Release",
  releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.0",
  checksumsUrl:
    "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SHA256SUMS.txt",
  verifiedCount: 27,
  latestCommit: "ab9ba31",
} as const;

export const PREVIOUS_RELEASES: PreviousReleaseSummary[] = [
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
        notes: "Carried forward for v2.1.0 (macos-26 queue cancelled during v2.1.0).",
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
    sizeBytes: 381518891,
    sha256: "3c97cb852e53830d607c38bd8d1ba5ee4ff1b4ca26d5ebd18fa548e3f16f018c",
    signingStatus: "Unsigned NSIS installer",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Setup-x64.exe",
    buildRef: "commit ab9ba31 · run 52770515508",
    notes: "Includes Boss Bot orchestration, Projects Core & Intelligence, OpenMaus SQLite stores, Screen Dive security hardening, and in-app What's New notes (16 locales).",
  },
  {
    id: "win-portable-x64",
    category: "desktop",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Portable-x64.exe",
    sizeBytes: 346865239,
    sha256: "b307a4cb3e68e0b31f71b628b964947ba68f0cfc70147f34cab4c1573ee1cdfb",
    signingStatus: "Unsigned portable executable",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Portable-x64.exe",
    buildRef: "commit ab9ba31 · run 52770515508",
  },
  {
    id: "mac-x64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.dmg",
    sizeBytes: 325045132,
    sha256: "58a06da9997600002f4b551df8399055dcfc9d4d6b413002b3b45ae59a458583",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-macOS-x64.dmg",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "mac-x64-zip",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.zip",
    sizeBytes: 315154280,
    sha256: "16c9cc6d430235fa363f0b799d2813b58bd6ec7c728c94b026166ad2410e6f80",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-macOS-x64.zip",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "mac-arm64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.dmg",
    sizeBytes: 315812322,
    sha256: "f7e40d3f4a3bac82ecd369cb63dd0ba605b6ab0b7c30681a996d13a044e3a079",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-macOS-arm64.dmg",
    buildRef: "commit ab9ba31 · run 52770515542",
    notes: "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch.",
  },
  {
    id: "mac-arm64-zip",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.zip",
    sizeBytes: 306047523,
    sha256: "54c51a6a5307f230d4d96db69e615ea19380139e05757e91a351edada76edaf3",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-macOS-arm64.zip",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "linux-x64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "x64",
    fileName: "SPARK-Linux-x64.AppImage",
    sizeBytes: 295546807,
    sha256: "24f4ad469a4b4ccaf9c39589b8ca2db131d25d80841164f3c4388d85f097afa7",
    signingStatus: "Unsigned AppImage (fuse3)",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Linux-x64.AppImage",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "linux-arm64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "arm64",
    fileName: "SPARK-Linux-arm64.AppImage",
    sizeBytes: 227301153,
    sha256: "40263f1b14c8c1ec6bae6292d87b90455cb5bee07b90cab5d80aa28bf6b7141f",
    signingStatus: "Unsigned AppImage (no Remote Desktop runtime)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Linux-arm64.AppImage",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "android-apk",
    category: "mobile",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.apk",
    sizeBytes: 411010896,
    sha256: "3462b293909d18662cf1687b441c681e53073954d3b5a4cfc30f3303dd57e7af",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Android-testing.apk",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "android-aab",
    category: "mobile",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.aab",
    sizeBytes: 272364926,
    sha256: "d31e2044e41ff74ae5cd01ec691551221e3f49352fac0405a8dab5f43371ae80",
    signingStatus: "Testing bundle (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Android-testing.aab",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "wearos-apk",
    category: "mobile",
    platform: "Wear OS",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.apk",
    sizeBytes: 4671987,
    sha256: "628e0c2cc3d14e67036d433976a1ba1ba37abafff875bfb5fe6dd679aa2dce43",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-WearOS-testing.apk",
    buildRef: "commit ab9ba31 · run 52770515542",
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
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-WearOS-testing.aab",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "ios-simulator",
    category: "mobile",
    platform: "iOS / iPadOS / watchOS (v2.0.2)",
    architecture: "simulator",
    fileName: "SPARK-iOS-Simulator-unsigned.zip",
    sizeBytes: 137570345,
    sha256: "22e0d24934ad0c68d261fea1665b6eadd428af40e5271d2356de2faead9206f8",
    signingStatus: "Unsigned Simulator bundle (from v2.0.2; Xcode 26)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-iOS-Simulator-unsigned.zip",
    buildRef: "v2.0.2 · commit cca2f4d · run 52432919855",
    notes: "The macos-26 runner queue timed out/cancelled during v2.1.0; download links to the verified v2.0.2 simulator bundle.",
  },
  {
    id: "chrome-ext",
    category: "extensions",
    platform: "Chrome Extension (MV3)",
    architecture: "browser",
    fileName: "SPARK-Chrome-Extension.zip",
    sizeBytes: 12106079,
    sha256: "3f210fc5005f9e9233043789a2084a5de4a2dc26cf9088a00472152964c064d1",
    signingStatus: "Unpacked MV3 zip archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Chrome-Extension.zip",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "obsidian-plugin",
    category: "extensions",
    platform: "Obsidian Plugin",
    architecture: "js",
    fileName: "SPARK-Obsidian-Plugin.zip",
    sizeBytes: 468661,
    sha256: "5bb8eca5f3f23ebdfca692156ce3d01f65bd5b60be596de278f868ecfd8940da",
    signingStatus: "Community plugin zip",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Obsidian-Plugin.zip",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "docker-linux-x64",
    category: "self-hosted",
    platform: "Self-Hosted Docker",
    architecture: "linux/amd64",
    fileName: "SPARK-Docker-linux-x64.tar.gz",
    sizeBytes: 703234646,
    sha256: "a0f2723f483d2195882ca045a6bb37a893674353277285b23fb4fddb23982c14",
    signingStatus: "Docker image archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Docker-linux-x64.tar.gz",
    buildRef: "commit ab9ba31 · run 52770515542",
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
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-docker-compose.yaml",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "web-bundle",
    category: "self-hosted",
    platform: "Web App Bundle",
    architecture: "static",
    fileName: "SPARK-Web-Bundle.tar.gz",
    sizeBytes: 26956858,
    sha256: "de3fb957b6c4b1138f38562b57f12f845df4c180be7f2cbdbf8f3681ad335f3d",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Web-Bundle.tar.gz",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "landing-bundle",
    category: "self-hosted",
    platform: "Landing Site Bundle",
    architecture: "static",
    fileName: "SPARK-Landing-Bundle.tar.gz",
    sizeBytes: 236917979,
    sha256: "6d97b0107329e4ab6fd89c1825f64f25416cabfe97fca42925848c9690275a8b",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Landing-Bundle.tar.gz",
    buildRef: "commit ab9ba31 · run 52770515542",
  },
  {
    id: "status-bundle",
    category: "self-hosted",
    platform: "Status App Bundle",
    architecture: "static",
    fileName: "SPARK-Status-Bundle.tar.gz",
    sizeBytes: 603604,
    sha256: "e0b51b25c3e6782dc87b8f2d2a4418dbb434ae48701dd2be907b6021fcff6ed6",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Status-Bundle.tar.gz",
    buildRef: "commit ab9ba31 · run 52770515542",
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
