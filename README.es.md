# ARA 1469 — Planetarium Show Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Crea el guion gráfico de la cúpula, cronometra cada escena y acierta el final.

Un constructor de espectáculos de planetario: crea escenas con visuales de la cúpula, conteo de palabras de la narración y música, y calcula el tiempo de cada escena según el ritmo, la duración total, alertas de ritmo y la secuencia de cues. Nota: el comando de gráfico imprime el SVG en stdout (`grafico > assets/grafico.svg`).

![captura](assets/print.png)

![gráfico](assets/grafico.svg)

## Cómo ejecutar

```sh
make demo
make serve   # http://127.0.0.1:14690
./bin/ara1469 build exemplo/show.json
./bin/ara1469 grafico assets/grafico.svg
./bin/ara1469 --version
```

La interfaz web está completa en inglés (predeterminado), portugués y español, con selector EN/PT/ES visible y preferencia guardada en `localStorage`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1469","porta":14690}`
- `GET /api/demo` → JSON de la demostración determinista sin conexión
- `POST /api/build` → mismo análisis que la CLI, JSON de entrada/salida

## Ejemplo

Entrada: `exemplo/show.json`. Resultado principal de la demostración: `6 scenes · 22.4 min`.

## Pruebas

```sh
make check
```

Las pruebas cubren el núcleo, los tres idiomas de la interfaz (mismas claves i18n en EN/PT/ES), los tres README y el gráfico determinista.

## Privacidad y límites honestos

Local y privado: escucha solo en `127.0.0.1:14690`, solo biblioteca estándar, cero dependencias, sin nube, sin telemetría, sin red externa. Es una ayuda de planificación, no asesoramiento profesional; verifica los detalles del mundo real (carreras, seguridad infantil, condiciones de observación, lugares) con personas cualificadas y fuentes oficiales.

## Licencia

MIT © 2026 allyxzs
