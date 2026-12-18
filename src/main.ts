import { readFileSync } from "node:fs";
import { buildShow, demo } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2).filter((x) => !x.startsWith("--lang"));
const cmd = args[0];
if (!cmd || cmd === "--help") console.log("usage: ara1469 demo|build <show.json>|grafico|serve|--version");
else if (cmd === "--version") console.log("ara1469 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 2));
else if (cmd === "build") {
  if (!args[1]) { console.error("build needs a JSON file"); process.exit(2); }
  console.log(JSON.stringify(buildShow(JSON.parse(readFileSync(args[1], "utf8"))), null, 2));
}
else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") serve();
else { console.error("unknown command", cmd); process.exit(2); }
