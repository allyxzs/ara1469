import { createServer } from "node:http";
import { buildShow, demo } from "./core.ts";
import { PAGE } from "./pagina.ts";
export const PORT = 14690;
function send(res: any, code: number, body: string, ctype = "application/json") {
  res.writeHead(code, { "Content-Type": ctype, "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}
export function makeServer() {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/") return send(res, 200, PAGE, "text/html; charset=utf-8");
    if (req.method === "GET" && url === "/api/health") return send(res, 200, JSON.stringify({ ok: true, agente: "ara1469", porta: PORT }));
    if (req.method === "GET" && url === "/api/demo") return send(res, 200, JSON.stringify(demo()));
    if (req.method === "POST" && url === "/api/build") {
      let data = ""; req.on("data", (c) => (data += c));
      req.on("end", () => {
        try { send(res, 200, JSON.stringify(buildShow(JSON.parse(data || "{}")))); }
        catch (e: any) { send(res, 400, JSON.stringify({ error: String(e.message ?? e) })); }
      });
      return;
    }
    send(res, 404, JSON.stringify({ error: "not found" }));
  });
}
export function serve() {
  makeServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 1469 on http://127.0.0.1:${PORT}`));
}
