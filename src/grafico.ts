import { demo } from "./core.ts";
export function graficoSvg(): string {
  const d = demo(); let rows = "";
  d.scenes.forEach((s, i) => {
    const y = 70 + i * 64; const w = Math.round(s.minutes * 90);
    rows += `<text x="30" y="${y + 21}" fill="#eef4ff" font-family="sans-serif" font-size="18">${s.n}. ${s.title}</text>` +
      `<rect x="330" y="${y}" width="${w}" height="30" rx="15" fill="#818cf8"/>` +
      `<text x="${342 + w}" y="${y + 21}" fill="#818cf8" font-family="sans-serif" font-size="16">${s.minutes} min</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480"><rect width="900" height="480" rx="28" fill="#0a1022"/><text x="30" y="42" fill="#fff" font-family="sans-serif" font-size="26" font-weight="700">Planetarium Show Builder — demo scenes</text>${rows}</svg>\n`;
}
