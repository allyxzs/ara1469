# ARA 1469 — Planetarium Show Builder

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Monte o storyboard da cúpula, cronometre cada cena e acerte o final.

Um construtor de shows de planetário: monte cenas com visuais da cúpula, contagem de palavras da narração e trilhas, e ele calcula o tempo de cada cena pelo ritmo da narração, a duração total, alertas de ritmo (cenas densas ou silenciosas demais) e a sequência de cues. Observação: o comando de gráfico imprime o SVG no stdout (`grafico > assets/grafico.svg`).

![print](assets/print.png)

![gráfico](assets/grafico.svg)

## Como rodar

```sh
make demo
make serve   # http://127.0.0.1:14690
./bin/ara1469 build exemplo/show.json
./bin/ara1469 grafico assets/grafico.svg
./bin/ara1469 --version
```

A interface web é completa em inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e preferência salva em `localStorage`.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1469","porta":14690}`
- `GET /api/demo` → JSON da demonstração offline determinística
- `POST /api/build` → mesma análise da CLI, JSON de entrada/saída

## Exemplo

Entrada: `exemplo/show.json`. Resultado principal da demonstração: `6 scenes · 22.4 min`.

## Testes

```sh
make check
```

Os testes cobrem o núcleo, os três idiomas da interface (mesmas chaves i18n em EN/PT/ES), os três READMEs e o gráfico determinístico.

## Privacidade e limites honestos

Local e privado: escuta só em `127.0.0.1:14690`, só biblioteca padrão, zero dependências, sem nuvem, sem telemetria, sem rede externa. É uma ajuda de planejamento, não aconselhamento profissional; confira detalhes do mundo real (carreiras, segurança de crianças, condições de observação, locais) com pessoas qualificadas e fontes oficiais.

## Licença

MIT © 2026 allyxzs
