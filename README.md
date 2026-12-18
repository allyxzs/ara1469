# ARA 1469 — Planetarium Show Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Storyboard the dome, time every scene, land the finale.

A planetarium show builder: storyboard scenes with dome visuals, narration word counts and music cues, and it computes each scene's runtime from narration pace, the total show length, pacing warnings (scenes too dense or too silent), and a printable cue sheet sequence. The hero is a dome storyboard strip. Note: the chart command prints SVG to stdout (`grafico > assets/grafico.svg`).

![print](assets/print.png)

![chart](assets/grafico.svg)

## Run

```sh
make demo
make serve   # http://127.0.0.1:14690
./bin/ara1469 build exemplo/show.json
./bin/ara1469 grafico assets/grafico.svg
./bin/ara1469 --version
```

The web interface is complete in English (default), Portuguese and Spanish, with a visible EN/PT/ES selector and the preference saved in `localStorage`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1469","porta":14690}`
- `GET /api/demo` → deterministic offline demo JSON
- `POST /api/build` → same analysis as the CLI, JSON in/out

## Example

Input: `exemplo/show.json`. Demo headline: `6 scenes · 22.4 min`.

## Tests

```sh
make check
```

Tests cover the core logic, the three interface languages (same i18n keys in EN/PT/ES), the three READMEs and the deterministic chart.

## Privacy & honest limits

Local-first and private: binds only `127.0.0.1:14690`, standard library only, zero dependencies, no cloud, no telemetry, no external network. This is a planning aid, not professional advice; verify real-world details (careers, child safety, observing conditions, venues) with qualified people and official sources.

## License

MIT © 2026 allyxzs
