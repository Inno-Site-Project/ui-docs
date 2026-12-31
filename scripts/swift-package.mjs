/* Собирает из примеров Swift пакет, чтобы проверить их компилятором: node scripts/swift-package.mjs <папка>; swift build. */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const out = process.argv[2] ?? ".swift-check";
const src = `${out}/Sources/Examples`;
mkdirSync(src, { recursive: true });
writeFileSync(
  `${out}/Package.swift`,
  `// swift-tools-version: 6.0
import PackageDescription
let package = Package(
    name: "Examples", platforms: [.macOS(.v14), .iOS(.v17)],
    dependencies: [.package(url: "https://github.com/Inno-Site-Project/ui-swift", from: "0.1.0")],
    targets: [.target(name: "Examples", dependencies: [.product(name: "InnomartUI", package: "ui-swift"), .product(name: "InnomartCorporateUI", package: "ui-swift")])]
)
`,
);
let count = 0;
for (const lib of ["ui", "corporate-ui"])
  for (const f of readdirSync(`examples/${lib}`).filter((f) => f.endsWith(".swift"))) {
    const name = `${lib}-${f.slice(0, -6)}`.replace(/-/g, "_");
    const code = readFileSync(`examples/${lib}/${f}`, "utf8")
      .replace(/\[\[([^|\]]*)\|([^\]]*)\]\]/g, "$2")
      .replace(/^@main\n/m, "");
    // У каждого файла своё пространство имён: примеры называются одинаково.
    writeFileSync(`${src}/${name}.swift`, `import InnomartCorporateUI\nimport InnomartUI\nimport SwiftUI\n\nenum ${name} {\n${code}\n}\n`);
    count++;
  }
console.log(`Примеров Swift: ${count}`);
