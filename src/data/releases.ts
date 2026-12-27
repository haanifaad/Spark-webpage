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
  tag: "v2.0.1",
  title: "SPARK v2.0.1 — Multi-Platform Release",
  releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.1",
  checksumsUrl:
    "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SHA256SUMS.txt",
  verifiedCount: 27,
  latestCommit: "4f56d71",
} as const;

export const PREVIOUS_RELEASES: PreviousReleaseSummary[] = [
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
        notes: "Carried forward from v2.0.0 (macos-26 queue timed out during v2.0.1).",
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
    sizeBytes: 279940417,
    sha256: "a69e45878bb1df9532582d826d9e6eb8e3005ad4598b6e540a5ee97270920dc4",
    signingStatus: "Unsigned NSIS installer",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Setup-x64.exe",
    buildRef: "commit 4f56d71 · run 51943411738",
    notes: "Includes Screen Dive built from canonical source, screendive-native.exe, Encrypted Backup Settings UI, and SPARK rebrand.",
  },
  {
    id: "win-portable-x64",
    category: "desktop",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Portable-x64.exe",
    sizeBytes: 254085141,
    sha256: "814bdc073cdb8104d8a5fd891a29ab266466b2b7e80827c89aa1df95ab5d7701",
    signingStatus: "Unsigned portable executable",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Portable-x64.exe",
    buildRef: "commit 4f56d71 · run 51943411738",
  },
  {
    id: "mac-x64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.dmg",
    sizeBytes: 324927649,
    sha256: "383cb9d7d765dc0a1d95e11853c9c414107872903dc99a9370307c204b4c432d",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-x64.dmg",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "mac-x64-zip",
    category: "desktop",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.zip",
    sizeBytes: 314968187,
    sha256: "1ae9a0b8088472a2685d19135f25f103a755ffc640c8d25270b7ff43b4ed34a9",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-x64.zip",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "mac-arm64-dmg",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.dmg",
    sizeBytes: 315602971,
    sha256: "32b2ee60710a4e3dc873d497e5e2ea27ab287735b7ead588267aca024edc5dd6",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-arm64.dmg",
    buildRef: "commit 4f56d71 · run 51943411705",
    notes: "Run `xattr -dr com.apple.quarantine /Applications/SPARK.app` if Gatekeeper blocks first launch.",
  },
  {
    id: "mac-arm64-zip",
    category: "desktop",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.zip",
    sizeBytes: 305861410,
    sha256: "c3fde357a96a682bbfa4f2e30c4e67c67229634d7a69df05eb4e697fe1af63f2",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-macOS-arm64.zip",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "linux-x64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "x64",
    fileName: "SPARK-Linux-x64.AppImage",
    sizeBytes: 295354230,
    sha256: "0b674b8e7c8987c31dda2cb837ea4da2614206583aeefe28555297fe49e9ef24",
    signingStatus: "Unsigned AppImage (fuse3)",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Linux-x64.AppImage",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "linux-arm64-appimage",
    category: "desktop",
    platform: "Linux",
    architecture: "arm64",
    fileName: "SPARK-Linux-arm64.AppImage",
    sizeBytes: 227108395,
    sha256: "2fc91013882be83c07ca93dc36c158cf6d01af160560c930d27b38cba18c7890",
    signingStatus: "Unsigned AppImage (no Remote Desktop runtime)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Linux-arm64.AppImage",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "android-apk",
    category: "mobile",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.apk",
    sizeBytes: 410923132,
    sha256: "692cbb4e494ffddfc6a7cce24e39d96e0879d58962a2fb737f696e6905a35ea7",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Android-testing.apk",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "android-aab",
    category: "mobile",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.aab",
    sizeBytes: 272326648,
    sha256: "23163cb96d91d78e5bef7f0412da4f428f363eb0400892f1eddc558a3b1d20f4",
    signingStatus: "Testing bundle (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Android-testing.aab",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "wearos-apk",
    category: "mobile",
    platform: "Wear OS",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.apk",
    sizeBytes: 4671987,
    sha256: "044b62e15fed49bb95e0d1ba250bf087d575640a20db3158716a59ff16a7303f",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-WearOS-testing.apk",
    buildRef: "commit 4f56d71 · run 51943411705",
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
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-WearOS-testing.aab",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "ios-simulator",
    category: "mobile",
    platform: "iOS / iPadOS / watchOS (v2.0.0)",
    architecture: "simulator",
    fileName: "SPARK-iOS-Simulator-unsigned.zip",
    sizeBytes: 137467752,
    sha256: "90d98832c0d10a616dbedd9d75393d2202c2478baa110495d9252a9598402746",
    signingStatus: "Unsigned Simulator bundle (from v2.0.0; Xcode 26)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-iOS-Simulator-unsigned.zip",
    buildRef: "v2.0.0 · commit 99d23e1 · run 51888994567",
    notes: "The macos-26 runner queue timed out before starting during v2.0.1; download links to the verified v2.0.0 simulator bundle.",
  },
  {
    id: "chrome-ext",
    category: "extensions",
    platform: "Chrome Extension (MV3)",
    architecture: "browser",
    fileName: "SPARK-Chrome-Extension.zip",
    sizeBytes: 12105088,
    sha256: "a6b583c02099d7436fd6299c1c4d8ef4a8ffa28494cb61cd24a582615969d72f",
    signingStatus: "Unpacked MV3 zip archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Chrome-Extension.zip",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "obsidian-plugin",
    category: "extensions",
    platform: "Obsidian Plugin",
    architecture: "js",
    fileName: "SPARK-Obsidian-Plugin.zip",
    sizeBytes: 467045,
    sha256: "adb49a192072b6098ad734a84556137f7eb5493f89a3799bfc6886d3c70bdb7a",
    signingStatus: "Community plugin zip",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Obsidian-Plugin.zip",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "docker-linux-x64",
    category: "self-hosted",
    platform: "Self-Hosted Docker",
    architecture: "linux/amd64",
    fileName: "SPARK-Docker-linux-x64.tar.gz",
    sizeBytes: 702989886,
    sha256: "177153d625163fe08b5bb0bb46720c9bb5bab4f61fd492aee3256aba256d3043",
    signingStatus: "Docker image archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Docker-linux-x64.tar.gz",
    buildRef: "commit 4f56d71 · run 51943411705",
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
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-docker-compose.yaml",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "web-bundle",
    category: "self-hosted",
    platform: "Web App Bundle",
    architecture: "static",
    fileName: "SPARK-Web-Bundle.tar.gz",
    sizeBytes: 26916250,
    sha256: "a434c737b7cabdd71bc519d5ebaa3c95464076060ded9d9ff5a9f7acf5db387a",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Web-Bundle.tar.gz",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "landing-bundle",
    category: "self-hosted",
    platform: "Landing Site Bundle",
    architecture: "static",
    fileName: "SPARK-Landing-Bundle.tar.gz",
    sizeBytes: 236859745,
    sha256: "689e3ff68b5348d343d852fe64e39551a47369f0b65dc7536122a9b171faba61",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Landing-Bundle.tar.gz",
    buildRef: "commit 4f56d71 · run 51943411705",
  },
  {
    id: "status-bundle",
    category: "self-hosted",
    platform: "Status App Bundle",
    architecture: "static",
    fileName: "SPARK-Status-Bundle.tar.gz",
    sizeBytes: 603607,
    sha256: "d5f328289404cf7577a7bec02496e6a1e031bb87641eeb65d04b9aef0ca93711",
    signingStatus: "Static deployment bundle",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.1/SPARK-Status-Bundle.tar.gz",
    buildRef: "commit 4f56d71 · run 51943411705",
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
