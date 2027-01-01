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
  "tag": "v2.1.1",
  "title": "SPARK v2.1.1 — Multi-Platform Release",
  "releaseUrl": "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.1",
  "checksumsUrl": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SHA256SUMS.txt",
  "verifiedCount": 24,
  "latestCommit": "3b7de28"
} as const;

export const PREVIOUS_RELEASES: PreviousReleaseSummary[] = [
  {
    "tag": "v2.1.0",
    "title": "SPARK v2.1.0 — Multi-Platform Release",
    "releaseUrl": "https://github.com/haanifaad/Spark2.0/releases/tag/v2.1.0",
    "checksumsUrl": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SHA256SUMS.txt",
    "assetCount": 27,
    "latestCommit": "ab9ba31",
    "highlights": [
      "Boss Bot orchestration and Projects Core and Intelligence.",
      "Screen Dive security hardening and OpenMaus SQLite stores.",
      "Approval execution and folder validation fixes."
    ],
    "artifacts": [
      {
        "platform": "Windows 10/11",
        "fileName": "SPARK-Setup-x64.exe",
        "sizeBytes": 381518891,
        "sha256": "3c97cb852e53830d607c38bd8d1ba5ee4ff1b4ca26d5ebd18fa548e3f16f018c",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Setup-x64.exe",
        "notes": "Includes Boss Bot orchestration, Projects Core & Intelligence, OpenMaus SQLite stores, Screen Dive security hardening, and in-app What's New notes (16 locales)."
      },
      {
        "platform": "Windows 10/11",
        "fileName": "SPARK-Portable-x64.exe",
        "sizeBytes": 346865239,
        "sha256": "b307a4cb3e68e0b31f71b628b964947ba68f0cfc70147f34cab4c1573ee1cdfb",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.0/SPARK-Portable-x64.exe"
      },
      {
        "platform": "iOS / iPadOS / watchOS (v2.0.2)",
        "fileName": "SPARK-iOS-Simulator-unsigned.zip",
        "sizeBytes": 137570345,
        "sha256": "22e0d24934ad0c68d261fea1665b6eadd428af40e5271d2356de2faead9206f8",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-iOS-Simulator-unsigned.zip",
        "notes": "The macos-26 runner queue timed out/cancelled during v2.1.0; download links to the verified v2.0.2 simulator bundle."
      }
    ]
  },
  {
    "tag": "v2.0.2",
    "title": "SPARK v2.0.2 — Multi-Platform Release",
    "releaseUrl": "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.2",
    "checksumsUrl": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SHA256SUMS.txt",
    "assetCount": 28,
    "latestCommit": "cacf374",
    "highlights": [
      "Smart Inbox, Workspace Turn Diff, Guardrails Audit, Local FTS5 Knowledge, and CRM Kanban wired across backend engines and UI.",
      "Added SPARK Features integration and Screen Dive PII/secret auto-redaction pipeline.",
      "Fixed screen-dive Electron postinstall in Windows CI and isolated DatabaseSync scopes in backup.test.ts for reliable atomic SQLite restore."
    ],
    "artifacts": [
      {
        "platform": "Windows 10/11 (x64)",
        "fileName": "SPARK-Setup-x64.exe",
        "sizeBytes": 381427716,
        "sha256": "88b26184811e3030a2835e6a5ae8e07cd21c31e4925896f73a77691421ec8585",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Setup-x64.exe"
      },
      {
        "platform": "Windows 10/11 Portable (x64)",
        "fileName": "SPARK-Portable-x64.exe",
        "sizeBytes": 346756202,
        "sha256": "50672d0afc27612c270289bc5b5a531f73b7aecf970d3a3d7fef38e9210e7a22",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-Portable-x64.exe"
      },
      {
        "platform": "iOS / iPadOS / watchOS (Simulator)",
        "fileName": "SPARK-iOS-Simulator-unsigned.zip",
        "sizeBytes": 137570345,
        "sha256": "22e0d24934ad0c68d261fea1665b6eadd428af40e5271d2356de2faead9206f8",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.2/SPARK-iOS-Simulator-unsigned.zip",
        "notes": "Carried forward for v2.1.0 (macos-26 queue cancelled during v2.1.0)."
      }
    ]
  },
  {
    "tag": "v2.0.1",
    "title": "SPARK v2.0.1 — Multi-Platform Release",
    "releaseUrl": "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.1",
    "checksumsUrl": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SHA256SUMS.txt",
    "assetCount": 27,
    "latestCommit": "4f56d71",
    "highlights": [
      "Windows x64 NSIS installer & portable executable rebuilt on commit 4f56d71 with Screen Dive built & tested from canonical source (16/16 Screen Dive tests passing).",
      "Wired owner/admin-only Screen Dive remote control API (screen-dive-v1) for SPARK mobile and Encrypted Backup Settings UI (Plan 026).",
      "Completed OpenBot -> SPARK rebrand across mobile deep links (spark://), watchOS/Wear OS companion apps, Auth API i18n keys, browser extension, Obsidian plugin, and status app."
    ],
    "artifacts": [
      {
        "platform": "Windows 10/11 (x64)",
        "fileName": "SPARK-Setup-x64.exe",
        "sizeBytes": 279940417,
        "sha256": "a69e45878bb1df9532582d826d9e6eb8e3005ad4598b6e540a5ee97270920dc4",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Setup-x64.exe"
      },
      {
        "platform": "Windows 10/11 Portable (x64)",
        "fileName": "SPARK-Portable-x64.exe",
        "sizeBytes": 254085141,
        "sha256": "814bdc073cdb8104d8a5fd891a29ab266466b2b7e80827c89aa1df95ab5d7701",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Portable-x64.exe"
      },
      {
        "platform": "macOS 13+ (Apple Silicon)",
        "fileName": "SPARK-macOS-arm64.dmg",
        "sizeBytes": 315602971,
        "sha256": "32b2ee60710a4e3dc873d497e5e2ea27ab287735b7ead588267aca024edc5dd6",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-arm64.dmg"
      },
      {
        "platform": "Linux (x64)",
        "fileName": "SPARK-Linux-x64.AppImage",
        "sizeBytes": 295354230,
        "sha256": "0b674b8e7c8987c31dda2cb837ea4da2614206583aeefe28555297fe49e9ef24",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Linux-x64.AppImage"
      }
    ]
  },
  {
    "tag": "v2.0.0",
    "title": "SPARK 2.0 — Initial Multi-Platform Release",
    "releaseUrl": "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.0",
    "checksumsUrl": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SHA256SUMS.txt",
    "assetCount": 28,
    "latestCommit": "362f901",
    "highlights": [
      "First official SPARK 2.0 multi-platform distribution (Windows x64 NSIS & Portable, macOS ARM64 & Intel x64, Linux x64 & ARM64 AppImage, Android & Wear OS testing builds, iOS Simulator bundle, Chrome Extension, Obsidian Plugin, Web/Landing/Status bundles, and Docker image).",
      "Windows x64 installer rebuilt on commit 362f901 bundling the initial Screen Dive runtime and SPARK UI branding fixes.",
      "Fixed Windows EPERM atomic SQLite swap issue in src/backend/backup/backup-restore.ts."
    ],
    "artifacts": [
      {
        "platform": "Windows 10/11 (x64)",
        "fileName": "SPARK-Setup-x64.exe",
        "sizeBytes": 279942040,
        "sha256": "ec2ae976423409842f3472b8ed561801b0a00484fc3bd3b8bffe5f92507600da",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Setup-x64.exe"
      },
      {
        "platform": "Windows 10/11 Portable (x64)",
        "fileName": "SPARK-Portable-x64.exe",
        "sizeBytes": 254050293,
        "sha256": "d247e405ac3f9f85c8c85e5e4970b7cb25809e8802217d3ab12032f99549c858",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Portable-x64.exe"
      },
      {
        "platform": "iOS / iPadOS / watchOS (Simulator)",
        "fileName": "SPARK-iOS-Simulator-unsigned.zip",
        "sizeBytes": 137467752,
        "sha256": "90d98832c0d10a616dbedd9d75393d2202c2478baa110495d9252a9598402746",
        "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-iOS-Simulator-unsigned.zip"
      }
    ]
  }
];

export const VERIFIED_ARTIFACTS: ReleaseArtifact[] = [
  {
    "id": "win-setup-x64",
    "category": "desktop",
    "platform": "Windows 10/11",
    "architecture": "x64",
    "fileName": "SPARK-Setup-x64.exe",
    "sizeBytes": 381563501,
    "sha256": "22d20cedca9fe9ee40a05bf16fb2e66878ed5a9654b5f2feeb73d894f8bd09f9",
    "signingStatus": "Unsigned NSIS installer",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Setup-x64.exe",
    "buildRef": "commit 3b7de28 · run 53068067477"
  },
  {
    "id": "win-portable-x64",
    "category": "desktop",
    "platform": "Windows 10/11",
    "architecture": "x64",
    "fileName": "SPARK-Portable-x64.exe",
    "sizeBytes": 346891011,
    "sha256": "73142edcdb06b056650214b192a0b0000eb4bd6b49d4615cf87b8225a21fc8f9",
    "signingStatus": "Unsigned portable executable",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Portable-x64.exe",
    "buildRef": "commit 3b7de28 · run 53068067477"
  },
  {
    "id": "mac-x64-dmg",
    "category": "desktop",
    "platform": "macOS 13+ (Intel)",
    "architecture": "x64",
    "fileName": "SPARK-macOS-x64.dmg",
    "sizeBytes": 325151957,
    "sha256": "977b6b81b6e0bedf94e5076610bf77867afe7e6130336c3c68993396ceee0111",
    "signingStatus": "Unsigned / un-notarized",
    "status": "experimental",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-macOS-x64.dmg",
    "buildRef": "commit 3b7de28 · run 53068067528",
    "notes": "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch."
  },
  {
    "id": "mac-x64-zip",
    "category": "desktop",
    "platform": "macOS 13+ (Intel)",
    "architecture": "x64",
    "fileName": "SPARK-macOS-x64.zip",
    "sizeBytes": 315238899,
    "sha256": "e4dc88e02e2719033d2fed5d7dd3b765e7ed02211e3ef2d4f1d1478a8e328c9d",
    "signingStatus": "Unsigned / un-notarized",
    "status": "experimental",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-macOS-x64.zip",
    "buildRef": "commit 3b7de28 · run 53068067528",
    "notes": "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch."
  },
  {
    "id": "mac-arm64-dmg",
    "category": "desktop",
    "platform": "macOS 13+ (Apple Silicon)",
    "architecture": "arm64",
    "fileName": "SPARK-macOS-arm64.dmg",
    "sizeBytes": 315891053,
    "sha256": "fcf2d740102fb9bae24b14af2f6f3645f7eaa51d8426b37e30861154b56eab3f",
    "signingStatus": "Unsigned / un-notarized",
    "status": "experimental",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-macOS-arm64.dmg",
    "buildRef": "commit 3b7de28 · run 53068067528",
    "notes": "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch."
  },
  {
    "id": "mac-arm64-zip",
    "category": "desktop",
    "platform": "macOS 13+ (Apple Silicon)",
    "architecture": "arm64",
    "fileName": "SPARK-macOS-arm64.zip",
    "sizeBytes": 306132130,
    "sha256": "a3d55fc44efbb711815f03882c4079e78ce15063363e7729ba02847b33677990",
    "signingStatus": "Unsigned / un-notarized",
    "status": "experimental",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-macOS-arm64.zip",
    "buildRef": "commit 3b7de28 · run 53068067528",
    "notes": "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch."
  },
  {
    "id": "linux-x64-appimage",
    "category": "desktop",
    "platform": "Linux",
    "architecture": "x64",
    "fileName": "SPARK-Linux-x64.AppImage",
    "sizeBytes": 295628659,
    "sha256": "aae83f66e29f3833956c3a79fcfff9178e86548339da90334462ab022bbf712d",
    "signingStatus": "Unsigned AppImage (fuse3)",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Linux-x64.AppImage",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "linux-arm64-appimage",
    "category": "desktop",
    "platform": "Linux",
    "architecture": "arm64",
    "fileName": "SPARK-Linux-arm64.AppImage",
    "sizeBytes": 227387029,
    "sha256": "4df5488ea473324c207b3cf719bbc0dee08edaede5097298c60b9b5d321d2baf",
    "signingStatus": "Unsigned AppImage (no Remote Desktop runtime)",
    "status": "experimental",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Linux-arm64.AppImage",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "ios-simulator",
    "category": "mobile",
    "platform": "iOS / iPadOS / watchOS (v2.0.2)",
    "architecture": "simulator",
    "fileName": "SPARK-iOS-Simulator-unsigned.zip",
    "sizeBytes": 137603916,
    "sha256": "f1af10889b0ffb6f6a8b76d794dc2e38c647e303235cfa4d4602551248338e08",
    "signingStatus": "Unsigned Simulator bundle (from v2.0.2; Xcode 26)",
    "status": "experimental",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-iOS-Simulator-unsigned.zip",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "chrome-ext",
    "category": "extensions",
    "platform": "Chrome Extension (MV3)",
    "architecture": "browser",
    "fileName": "SPARK-Chrome-Extension.zip",
    "sizeBytes": 12106146,
    "sha256": "40f0c58af038b2eb2f9f00caf6d13abdf33b4a46c14722b7ee624619d739739a",
    "signingStatus": "Unpacked MV3 zip archive",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Chrome-Extension.zip",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "obsidian-plugin",
    "category": "extensions",
    "platform": "Obsidian Plugin",
    "architecture": "js",
    "fileName": "SPARK-Obsidian-Plugin.zip",
    "sizeBytes": 468686,
    "sha256": "6769b718b2bb7189db69421e739147ac3b596ec0f456a19485080f35502de904",
    "signingStatus": "Community plugin zip",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Obsidian-Plugin.zip",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "docker-linux-x64",
    "category": "self-hosted",
    "platform": "Self-Hosted Docker",
    "architecture": "linux/amd64",
    "fileName": "SPARK-Docker-linux-x64.tar.gz",
    "sizeBytes": 703398390,
    "sha256": "54102c13cc81a0acf5fb04ddecfbc09a851a27d23fd53fb4733379b3b2967aa6",
    "signingStatus": "Docker image archive",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Docker-linux-x64.tar.gz",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "docker-compose",
    "category": "self-hosted",
    "platform": "Docker Compose Config",
    "architecture": "yaml",
    "fileName": "SPARK-docker-compose.yaml",
    "sizeBytes": 285,
    "sha256": "ee9a5ce9e647e141b6332bb8f232a2cc221cfb7a1553eb0ed640894bc843a0a1",
    "signingStatus": "Compose configuration file",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-docker-compose.yaml",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "web-bundle",
    "category": "self-hosted",
    "platform": "Web App Bundle",
    "architecture": "static",
    "fileName": "SPARK-Web-Bundle.tar.gz",
    "sizeBytes": 26929828,
    "sha256": "6d12ef4639bfc35a4d0b84c07767baf458d697b6a4b72ccb17234a9772ca89cc",
    "signingStatus": "Static deployment bundle",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Web-Bundle.tar.gz",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "landing-bundle",
    "category": "self-hosted",
    "platform": "Landing Site Bundle",
    "architecture": "static",
    "fileName": "SPARK-Landing-Bundle.tar.gz",
    "sizeBytes": 236811249,
    "sha256": "b2fd75a53139ea8b3339abf124ee40e5ace8e13fb16463845bbb0b6d88862c5b",
    "signingStatus": "Static deployment bundle",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Landing-Bundle.tar.gz",
    "buildRef": "commit 3b7de28 · run 53068067528"
  },
  {
    "id": "status-bundle",
    "category": "self-hosted",
    "platform": "Status App Bundle",
    "architecture": "static",
    "fileName": "SPARK-Status-Bundle.tar.gz",
    "sizeBytes": 603211,
    "sha256": "e5ba8e35d24b9c52b2a105c58044dd3b5580b9d32976404c1346aa636915afdb",
    "signingStatus": "Static deployment bundle",
    "status": "available",
    "url": "https://github.com/haanifaad/Spark2.0/releases/download/v2.1.1/SPARK-Status-Bundle.tar.gz",
    "buildRef": "commit 3b7de28 · run 53068067528"
  }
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
