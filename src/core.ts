// Core: planetarium show script & sequence builder. Pure, deterministic.
export interface Scene { title: string; visual: string; narration_words: number; music?: string; pause_sec?: number }
export interface Show { title: string; audience?: string; words_per_minute?: number; scenes: Scene[] }
export interface ScenePlan { n: number; title: string; visual: string; music: string; minutes: number; starts_at_min: number; warning: string }
export interface Result { headline: string; score: number; title: string; total_minutes: number; scenes: ScenePlan[]; warnings: string[]; note: string }

export function buildShow(show: Show): Result {
  if (!show || !Array.isArray(show.scenes) || show.scenes.length === 0) throw new Error("scenes required");
  const wpm = show.words_per_minute ?? 130;
  if (!(wpm >= 60 && wpm <= 220)) throw new Error("words_per_minute must be 60..220");
  let clock = 0; const warnings: string[] = []; const scenes: ScenePlan[] = [];
  show.scenes.forEach((s, i) => {
    if (!s.title || !s.visual) throw new Error(`scene ${i + 1} needs title and visual`);
    if (!(s.narration_words >= 0)) throw new Error(`scene ${i + 1} narration_words must be >= 0`);
    const minutes = Math.round((s.narration_words / wpm + (s.pause_sec ?? 10) / 60) * 10) / 10;
    let warning = "ok";
    if (minutes > 7) { warning = "long scene — consider splitting"; warnings.push(`Scene ${i + 1} "${s.title}" runs ${minutes} min`); }
    if (s.narration_words === 0 && (s.pause_sec ?? 10) < 20) { warning = "near-silent scene — add narration or a longer music pause"; warnings.push(`Scene ${i + 1} "${s.title}" is near-silent`); }
    scenes.push({ n: i + 1, title: s.title, visual: s.visual, music: s.music ?? "—", minutes, starts_at_min: Math.round(clock * 10) / 10, warning });
    clock += minutes;
  });
  const total = Math.round(clock * 10) / 10;
  if (total > 45) warnings.push(`Total ${total} min exceeds a typical 45 min dome slot`);
  return { headline: `${scenes.length} scenes · ${total} min`, score: scenes.length, title: show.title ?? "Untitled show",
    total_minutes: total, scenes, warnings,
    note: "Planning aid — rehearse narration timing and check venue/dome constraints before showtime." };
}
export const DEMO_SHOW: Show = {
  title: "One Night, Whole Sky", audience: "families", words_per_minute: 130,
  scenes: [
    { title: "Lights Down", visual: "dome fade to Milky Way", narration_words: 260, music: "ambient pads", pause_sec: 30 },
    { title: "Our Neighborhood", visual: "solar system fly-out", narration_words: 520, music: "strings", pause_sec: 15 },
    { title: "Moon Phases", visual: "lunar cycle timelapse", narration_words: 390, music: "piano", pause_sec: 20 },
    { title: "Deep Sky", visual: "nebula zoom M42", narration_words: 650, music: "choir swell", pause_sec: 20 },
    { title: "Exoplanets", visual: "transit animation", narration_words: 455, music: "synth pulse", pause_sec: 15 },
    { title: "Finale: Dawn", visual: "sunrise over horizon", narration_words: 325, music: "full theme", pause_sec: 40 },
  ],
};
export function demo(): Result { return buildShow(DEMO_SHOW); }
