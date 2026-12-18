<p align="center"><img src="assets/logo.svg" width="120" alt="ara1669 logo"></p>

# ara1669 — Diário de Campo de Ornitologia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Registro de observação de aves com notas de comportamento — local, private, trilingual.

## O que faz

Registro de observação de aves com notas de comportamento local e privado. Dashboard escuro premium com herói “binocular field card”, interface trilíngue EN/PT/ES (inglês padrão, escolha salva), zero dependências, só biblioteca padrão.

- Records: **Observations** × **Watch minutes**, with totals, average, top record and share.
- Built-in calculator: **Observation effort index** (pts).
- Deterministic offline demo (fictional data, reference date 2026-12-18).

![print](assets/print.png)

![chart](assets/grafico.svg)

## Como rodar

```sh
make check
make demo
make serve
```

Abra http://127.0.0.1:16690 após `make serve`. CLI: `demo`, `analyze exemplo/items.json`, `grafico [caminho]`, `serve`, `--version`, `--lang en|pt|es`.

## Exemplo (saída real da demo)

```json
{
  "agent": "ara1669",
  "name": "Ornithology Field Log",
  "reference_date": "2026-12-18",
  "items": [
    {
      "name": "Rufous-bellied thrush",
      "value": 18,
      "secondary": 45
    },
    {
      "name": "Great kiskadee",
      "value": 24,
      "secondary": 60
    },
    {
      "name": "Blue dacnis",
      "value": 9,
      "secondary": 30
    },
    {
      "name": "Burrowing owl",
      "value": 6,
      "secondary": 50
    },
    {
      "name": "Southern lapwing",
      "value": 15,
      "secondary": 40
    },
    {
      "name": "Violaceous euphonia",
      "value": 11,
      "secondary": 35
    }
  ],
  "summary": {
    "agent": "ara1669",
    "count": 6,
    "total": 83,
    "average": 13.83,
    "top": "Great kiskadee",
    "top_value": 24,
    "top_share_pct": 28.9,
    "secondary_average": 43.33,
    "reference_date": "2026-12-18"
  }
}
```

## API

`GET /api/health`, `GET /api/demo`, `POST /api/analyze` com `{"items":[{"name":"x","value":1,"secondary":2}]}`.

## Testes

`make check` roda todos os testes (incluindo os trilíngues), regenera o gráfico e confere o diff, e executa demo + analyze no exemplo.

## Privacidade

Roda só em 127.0.0.1. Sem nuvem, sem telemetria, sem requisições externas; seus dados não saem desta máquina.

## Limites honestos

Contagens dependem de esforço, estação e detectabilidade; não são censo populacional.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
