import release from "../generated/release.json" with { type: "json" };
import type { LibId, Text } from "./types";

export const platformIds = ["react", "vue", "kotlin", "swift", "flutter"] as const;
export type Platform = (typeof platformIds)[number];

export type PlatformInfo = {
  id: Platform;
  name: string;
  about: Text;
  /** Расширение файла примера рядом с React-примером. */
  file: string;
  /** Язык подсветки. */
  code: string;
  repo: Record<LibId, string>;
  /** Где выходят пакеты. От этого зависит, что написать, пока выпуска нет. */
  registry: string;
};

const both = (repo: string) => ({ ui: repo, "corporate-ui": repo });
const org = "https://github.com/Inno-Site-Project";

export const platforms: PlatformInfo[] = [
  { id: "react", name: "React", about: ["React 19, Next.js, Vite и другие сборщики", "React 19, Next.js, Vite and other bundlers"], file: "tsx", code: "tsx", repo: { ui: `${org}/ui`, "corporate-ui": `${org}/corporate-ui` }, registry: "npm" },
  { id: "vue", name: "Vue", about: ["Vue 3.5 и Nuxt", "Vue 3.5 and Nuxt"], file: "vue", code: "vue", repo: both(`${org}/ui-vue`), registry: "npm" },
  { id: "kotlin", name: "Kotlin", about: ["Jetpack Compose для Android и компьютера", "Jetpack Compose for Android and desktop"], file: "kt", code: "kotlin", repo: both(`${org}/ui-compose`), registry: "JitPack" },
  { id: "swift", name: "Swift", about: ["SwiftUI для iOS и macOS", "SwiftUI for iOS and macOS"], file: "swift", code: "swift", repo: both(`${org}/ui-swift`), registry: "GitHub" },
  { id: "flutter", name: "Flutter", about: ["iOS, Android, веб и компьютер из одного кода", "iOS, Android, web and desktop from one codebase"], file: "dart", code: "dart", repo: both(`${org}/ui-flutter`), registry: "pub.dev" },
];

/** Вышедшая версия или null, если пакет ещё не опубликован. Спрашивает scripts/release.mjs. */
export const released = (platform: Platform, lib: LibId): string | null => (release as Record<string, Record<string, string | null>>)[platform]?.[lib] ?? null;
export const isReleased = (platform: Platform) => !!released(platform, "ui") && !!released(platform, "corporate-ui");
