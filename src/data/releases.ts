import type { FeatureStatus } from "./site";

export interface ReleaseArtifact {
  id: string;
  platform: string;
  architecture: string;
  fileName: string;
  sizeBytes: number;
  sha256: string;
  signingStatus: string;
  status: FeatureStatus;
  url: string;
  notes?: string;
}

export const LATEST_RELEASE = {
  tag: "v2.0.0",
  title: "SPARK 2.0 — Multi-Platform Release",
  releaseUrl: "https://github.com/haanifaad/Spark2.0/releases/tag/v2.0.0",
  checksumsUrl:
    "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SHA256SUMS.txt",
  verifiedCount: 28,
} as const;

export const VERIFIED_ARTIFACTS: ReleaseArtifact[] = [
  {
    id: "win-setup-x64",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Setup-x64.exe",
    sizeBytes: 279563428,
    sha256: "e1da12122e7903b17706d68e0ee2cd241d443b757614c1dae41f07ef124921e1",
    signingStatus: "Unsigned NSIS installer",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Setup-x64.exe",
  },
  {
    id: "win-portable-x64",
    platform: "Windows 10/11",
    architecture: "x64",
    fileName: "SPARK-Portable-x64.exe",
    sizeBytes: 253767901,
    sha256: "e7012d1330cc755e56daabc59fb829d6dddb1d6a160128dc204dbdbbaf7a55ab",
    signingStatus: "Unsigned portable executable",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Portable-x64.exe",
  },
  {
    id: "mac-arm64-dmg",
    platform: "macOS 13+ (Apple Silicon)",
    architecture: "arm64",
    fileName: "SPARK-macOS-arm64.dmg",
    sizeBytes: 315515915,
    sha256: "b59b67b24eb849687c8d70f28066ff513c276719ee6c0aaf04f8f3660da26191",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-macOS-arm64.dmg",
    notes: "Built from commit 6039f4a; macOS quarantine removal may be needed.",
  },
  {
    id: "mac-x64-dmg",
    platform: "macOS 13+ (Intel)",
    architecture: "x64",
    fileName: "SPARK-macOS-x64.dmg",
    sizeBytes: 324836986,
    sha256: "2114216b9354bc04c6de13b8d5a2c0966f053b4c3227f19c8437ef7e9b50b36f",
    signingStatus: "Unsigned / un-notarized",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-macOS-x64.dmg",
  },
  {
    id: "linux-x64-appimage",
    platform: "Linux",
    architecture: "x64",
    fileName: "SPARK-Linux-x64.AppImage",
    sizeBytes: 295358936,
    sha256: "60182bae093db9781c69118d90cf79a26e092eade8fb416f46788571ecbbfb9f",
    signingStatus: "Unsigned AppImage (fuse3)",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Linux-x64.AppImage",
  },
  {
    id: "linux-arm64-appimage",
    platform: "Linux",
    architecture: "arm64",
    fileName: "SPARK-Linux-arm64.AppImage",
    sizeBytes: 227112588,
    sha256: "2e95bfb48a7280124fecaeab19721c050d5d2a1eedc886d9fbde0a3f6ec1c62f",
    signingStatus: "Unsigned AppImage (no Remote Desktop runtime)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Linux-arm64.AppImage",
  },
  {
    id: "android-apk",
    platform: "Android",
    architecture: "universal",
    fileName: "SPARK-Android-testing.apk",
    sizeBytes: 410820388,
    sha256: "bfad0a2b603c3d6587ea91f8e655e1bf29c33275ac9372fe00ccbbf6c5879670",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Android-testing.apk",
  },
  {
    id: "wearos-apk",
    platform: "Wear OS",
    architecture: "universal",
    fileName: "SPARK-WearOS-testing.apk",
    sizeBytes: 4671987,
    sha256: "272d9457b1ddb27402540b2886d6b5d5cf82f6958abf3320937e2b0b1939838c",
    signingStatus: "Testing build (no production keystore)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-WearOS-testing.apk",
  },
  {
    id: "ios-simulator",
    platform: "iOS / iPadOS / watchOS",
    architecture: "simulator",
    fileName: "SPARK-iOS-Simulator-unsigned.zip",
    sizeBytes: 137467752,
    sha256: "90d98832c0d10a616dbedd9d75393d2202c2478baa110495d9252a9598402746",
    signingStatus: "Unsigned Simulator bundle (requires Apple certs for .ipa)",
    status: "experimental",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-iOS-Simulator-unsigned.zip",
  },
  {
    id: "chrome-ext",
    platform: "Chrome Extension (MV3)",
    architecture: "browser",
    fileName: "SPARK-Chrome-Extension.zip",
    sizeBytes: 12103823,
    sha256: "dda6473b2e771444545ed73ae821db03d93eb4190c22dfe7410c4707e57818c4",
    signingStatus: "Unpacked zip archive",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Chrome-Extension.zip",
  },
  {
    id: "obsidian-plugin",
    platform: "Obsidian Plugin",
    architecture: "js",
    fileName: "SPARK-Obsidian-Plugin.zip",
    sizeBytes: 465738,
    sha256: "5e0153d9ab50813ce5626cde2e45fa3fc6775714cc43497009639c0d3dda6023",
    signingStatus: "Community plugin zip",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Obsidian-Plugin.zip",
  },
  {
    id: "docker-linux-x64",
    platform: "Self-Hosted Docker",
    architecture: "linux/amd64",
    fileName: "SPARK-Docker-linux-x64.tar.gz",
    sizeBytes: 702998079,
    sha256: "38e7185c67c8802d1aa3c7f04280f39fbbf65d4b04e8685c0186e435cbbba524",
    signingStatus: "Docker image archive + compose file",
    status: "available",
    url: "https://github.com/haanifaad/Spark2.0/releases/download/v2.0.0/SPARK-Docker-linux-x64.tar.gz",
  },
];

export function formatBytes(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}
