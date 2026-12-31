import type { LibId, Text } from "./types";

type Snippet = { lang: string; code: string | Text };

/** Приставка открытых переменных CSS. */
export const varPrefix: Record<LibId, string> = { ui: "--iu-", "corporate-ui": "--ic-" };

export function snippets(lib: LibId): Record<string, Snippet> {
  const pkg = `@innomart/${lib}`;
  const v = varPrefix[lib];
  return {
    npm: { lang: "bash", code: `npm install ${pkg}` },
    "css-file": { lang: "ts", code: `import "${pkg}/styles.css";` },
    "css-tailwind": { lang: "css", code: `@layer theme, base, innomart, components, utilities;\n@import "tailwindcss";\n@import "${pkg}/styles.layer.css";` },
    "title-font": { lang: "tsx", code: [`import { titleFont } from "${pkg}";\n\n<h1 className={titleFont("Заказы")}>Заказы</h1>`, `import { titleFont } from "${pkg}";\n\n<h1 className={titleFont("Orders")}>Orders</h1>`] },
    fonts: {
      lang: "html",
      code: `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Onest:wght@400..700&family=Unbounded:wght@${lib === "ui" ? "600" : "400..600"}&display=swap" />`,
    },
    "fonts-next": {
      lang: "tsx",
      code: `import { Onest, Unbounded } from "next/font/google";\n\nconst text = Onest({ subsets: ["latin", "cyrillic"], variable: "${v}font-ui" });\nconst title = Unbounded({ subsets: ["latin", "cyrillic"], variable: "${v}font-title" });\n\n<html className={\`\${text.variable} \${title.variable}\`}>`,
    },
    "link-next": { lang: "tsx", code: `import { NextLinkProvider } from "${pkg}/next";\n\n<NextLinkProvider>{children}</NextLinkProvider>` },
    "link-other": {
      lang: "tsx",
      code: `import { Link as RouterLink } from "react-router";\nimport { LinkProvider } from "${pkg}";\n\nconst AppLink = ({ href, ...props }) => <RouterLink to={href} {...props} />;\n\n<LinkProvider component={AppLink}>{children}</LinkProvider>`,
    },
    locale: { lang: "tsx", code: `import { UiLocaleProvider } from "${pkg}";\n\n<UiLocaleProvider locale="uz">{children}</UiLocaleProvider>` },
    theme: { lang: "ts", code: `document.documentElement.classList.toggle("dark", isDark);` },
    brand: {
      lang: "css",
      code:
        lib === "ui"
          ? `:root {\n  ${v}brand: #0a7d57;\n  ${v}brand-hover: #086847;\n  ${v}brand-foreground: #ffffff;\n  ${v}brand-soft: #d6f0e4;\n  ${v}brand-soft-foreground: #087050;\n}`
          : `:root {\n  ${v}brand: #0a7d57;\n  ${v}brand-hover: #086847;\n  ${v}brand-strong: #087050;\n  ${v}brand-deep: #064d37;\n}`,
    },
    providers: {
      lang: "tsx",
      code:
        lib === "ui"
          ? `import { ToastProvider, TooltipProvider } from "${pkg}";\n\n<TooltipProvider>\n  <ToastProvider>{children}</ToastProvider>\n</TooltipProvider>`
          : `import { ToastProvider } from "${pkg}";\n\n<ToastProvider>{children}</ToastProvider>`,
    },
  };
}

/** Установка и настройка на остальных платформах. */
export function nativeSnippets(lib: LibId): Record<string, Snippet> {
  const corp = lib === "corporate-ui";
  const P = corp ? "Corp" : "Inno";
  const vue = `@innomart/${lib}-vue`;
  const dart = corp ? "innomart_corporate_ui" : "innomart_ui";
  const v = varPrefix[lib];
  const group = "com.github.Inno-Site-Project.ui-compose";
  return {
    "vue-install": { lang: "bash", code: `npm install ${vue}` },
    "vue-css": { lang: "ts", code: `import "${vue}/styles.css";` },
    "vue-layer": { lang: "css", code: `@layer theme, base, innomart, components, utilities;\n@import "tailwindcss";\n@import "${vue}/styles.layer.css";` },
    "vue-providers": {
      lang: "vue",
      code: corp
        ? `<script setup lang="ts">\nimport { ToastProvider } from "${vue}";\n</script>\n\n<template>\n  <ToastProvider><RouterView /></ToastProvider>\n</template>`
        : `<script setup lang="ts">\nimport { ToastProvider, TooltipProvider } from "${vue}";\n</script>\n\n<template>\n  <TooltipProvider>\n    <ToastProvider><RouterView /></ToastProvider>\n  </TooltipProvider>\n</template>`,
    },
    "vue-locale": { lang: "vue", code: `<UiLocaleProvider locale="uz"><App /></UiLocaleProvider>` },
    "vue-link": { lang: "vue", code: `<script setup lang="ts">\nimport { RouterLink } from "vue-router";\nimport { LinkProvider } from "${vue}";\n</script>\n\n<template>\n  <LinkProvider :component="RouterLink"><App /></LinkProvider>\n</template>` },

    "kotlin-repo": { lang: "kotlin", code: `// settings.gradle.kts\ndependencyResolutionManagement {\n    repositories {\n        google()\n        mavenCentral()\n        maven("https://jitpack.io") { content { includeGroup("${group}") } }\n    }\n}` },
    "kotlin-install": { lang: "kotlin", code: `// build.gradle.kts\ndependencies {\n    implementation("${group}:${lib}:0.1.0")\n}` },
    "kotlin-locale": { lang: "kotlin", code: `${P}Theme(locale = InnoLocale.Uz) { App() }` },
    "kotlin-theme": { lang: "kotlin", code: `${P}Theme(mode = InnoThemeMode.Dark) { App() }` },
    "kotlin-toast": { lang: "kotlin", code: [`${P}Theme {\n    ${P}ToastProvider { App() }\n}\n\n// В любом компоненте внутри\nval toast = Local${P}Toast.current\n${P}Button("Сохранить") { toast.show("Сохранено") }`, `${P}Theme {\n    ${P}ToastProvider { App() }\n}\n\n// In any component inside\nval toast = Local${P}Toast.current\n${P}Button("Save") { toast.show("Saved") }`] },
    "kotlin-brand": { lang: "kotlin", code: `${P}Theme(light = ${P}Colors.Light.copy(brand = Color(0xFF087050))) { App() }` },
    "kotlin-color": { lang: "kotlin", code: `Box(Modifier.background(${P}Theme.colors.brand))` },

    "swift-install": { lang: "swift", code: `dependencies: [.package(url: "https://github.com/Inno-Site-Project/ui-swift", from: "0.1.0")],\ntargets: [\n    .target(name: "App", dependencies: [.product(name: "${corp ? "InnomartCorporateUI" : "InnomartUI"}", package: "ui-swift")])\n]` },
    "swift-locale": { lang: "swift", code: `${P}Theme(locale: .uz) { AppView() }` },
    "swift-theme": { lang: "swift", code: `${P}Theme(mode: .dark) { AppView() }` },
    "swift-toast": { lang: "swift", code: [`@Environment(\\.innoToast) private var toast\n\n${P}Button("Сохранить") { toast.show("Сохранено") }`, `@Environment(\\.innoToast) private var toast\n\n${P}Button("Save") { toast.show("Saved") }`] },
    "swift-brand": { lang: "swift", code: `var colors: ${P}Colors {\n    var colors = ${P}Colors.light\n    colors.brand = Color(red: 0.03, green: 0.44, blue: 0.31)\n    return colors\n}\n\n${P}Theme(light: colors) { AppView() }` },
    "swift-color": { lang: "swift", code: `@Environment(\\.${corp ? "corp" : "inno"}) private var theme\n\nRectangle().fill(theme.colors.brand)` },

    "flutter-install": { lang: "bash", code: `flutter pub add ${dart}` },
    "flutter-locale": { lang: "dart", code: `${P}Theme(locale: InnoLocale.uz, child: child)` },
    "flutter-theme": { lang: "dart", code: `${P}Theme(mode: InnoThemeMode.dark, child: child)` },
    "flutter-toast": { lang: "dart", code: [`MaterialApp(\n  builder: (context, child) => ${P}Theme(child: ${P}ToastProvider(child: child!)),\n  home: const HomePage(),\n)\n\n// На любом экране\ncontext.${corp ? "corpToast" : "toast"}('Сохранено');`, `MaterialApp(\n  builder: (context, child) => ${P}Theme(child: ${P}ToastProvider(child: child!)),\n  home: const HomePage(),\n)\n\n// On any screen\ncontext.${corp ? "corpToast" : "toast"}('Saved');`] },
    "flutter-brand": { lang: "dart", code: `${P}Theme(\n  data: ${P}ThemeData(colors: ${P}Colors.light.copyWith(brand: const Color(0xFF087050))),\n  child: child,\n)` },
    "flutter-color": { lang: "dart", code: `ColoredBox(color: context.${corp ? "corp" : "inno"}.colors.brand)` },
  };
}
