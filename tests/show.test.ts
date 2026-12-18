import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildShow, demo, DEMO_SHOW } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/servidor.ts";

test("demo totals", () => { const d = demo(); assert.equal(d.scenes.length, 6); assert.ok(d.total_minutes > 20 && d.total_minutes < 30); assert.equal(d.headline, `6 scenes · ${d.total_minutes} min`); });
test("scene timing from wpm", () => { const r = buildShow({ title: "T", words_per_minute: 100, scenes: [{ title: "A", visual: "v", narration_words: 200, pause_sec: 0 }] }); assert.equal(r.scenes[0].minutes, 2); });
test("warnings long and silent", () => { const r = buildShow({ title: "T", scenes: [{ title: "Long", visual: "v", narration_words: 2000 }, { title: "Quiet", visual: "v", narration_words: 0, pause_sec: 5 }] }); assert.ok(r.warnings.length >= 2); });
test("validation", () => { assert.throws(() => buildShow({ title: "T", scenes: [] })); assert.throws(() => buildShow({ title: "T", words_per_minute: 10, scenes: DEMO_SHOW.scenes })); });
test("grafico deterministic", () => { assert.equal(graficoSvg(), graficoSvg()); assert.ok(graficoSvg().includes("#818cf8")); });
test("trilingual page same keys", () => {
  for (const t of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1469-lang"]) assert.ok(PAGE.includes(t), t);
  for (const k of ["kicker","title","subtitle","run","privacy","result","how","limits","output"])
    assert.equal(PAGE.split(`"${k}":`).length - 1, 3, k);
});
test("readmes link", () => { for (const f of ["README.md","README.pt-BR.md","README.es.md"]) { const t = readFileSync(f, "utf8"); assert.ok(t.includes("README.pt-BR.md") && t.includes("assets/demo.gif"), f); } });
test("api health/demo/build", async () => {
  const srv = makeServer(); await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(h, { ok: true, agente: "ara1469", porta: 14690 });
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json(); assert.equal(d.scenes.length, 6);
    const p = await (await fetch(`http://127.0.0.1:${port}/api/build`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(DEMO_SHOW) })).json();
    assert.equal(p.total_minutes, d.total_minutes);
  } finally { srv.close(); }
});
