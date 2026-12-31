import type { Text } from "./types";

export const platformIds = ["react", "vue", "kotlin", "swift", "flutter"] as const;
export type Platform = (typeof platformIds)[number];

export type PlatformInfo = {
  id: Platform;
  name: string;
  about: Text;
  /** ready: можно ставить; progress: библиотека пишется. */
  status: "ready" | "progress";
  /** Расширение файла примера рядом с React-примером. */
  file: string;
  /** Язык подсветки. */
  code: string;
  repo?: Partial<Record<"ui" | "corporate-ui", string>>;
};

export const platforms: PlatformInfo[] = [
  {
    id: "react",
    name: "React",
    about: ["React 19, Next.js, Vite и другие сборщики", "React 19, Next.js, Vite and other bundlers"],
    status: "ready",
    file: "tsx",
    code: "tsx",
    repo: { ui: "https://github.com/Inno-Site-Project/ui", "corporate-ui": "https://github.com/Inno-Site-Project/corporate-ui" },
  },
  { id: "vue", name: "Vue", about: ["Vue 3", "Vue 3"], status: "progress", file: "vue", code: "vue" },
  { id: "kotlin", name: "Kotlin", about: ["Jetpack Compose для Android", "Jetpack Compose for Android"], status: "progress", file: "kt", code: "kotlin" },
  { id: "swift", name: "Swift", about: ["SwiftUI для iOS", "SwiftUI for iOS"], status: "progress", file: "swift", code: "swift" },
  { id: "flutter", name: "Flutter", about: ["Android и iOS из одного кода", "Android and iOS from one codebase"], status: "progress", file: "dart", code: "dart" },
];
