<p align="center"><img src="assets/logo.svg" width="120" alt="ara1669 logo"></p>

# ara1669 — Ornithology Field Log

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Bird observation log with behavior notes — local, private, trilingual.

## What it does

Local-first bird observation log with behavior notes. Dark premium dashboard with a binocular field card hero, trilingual EN/PT/ES interface (English by default, choice saved), zero dependencies, standard library only.

- Records: **Observations** × **Watch minutes**, with totals, average, top record and share.
- Built-in calculator: **Observation effort index** (pts).
- Deterministic offline demo (fictional data, reference date 2026-12-18).

![print](assets/print.png)

![chart](assets/grafico.svg)

## Quick start

```sh
make check
make demo
make serve
```

Open http://127.0.0.1:16690 after `make serve`. CLI: `demo`, `analyze exemplo/items.json`, `grafico [path]`, `serve`, `--version`, `--lang en|pt|es`.

## Example (real demo output)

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

`GET /api/health`, `GET /api/demo`, `POST /api/analyze` with `{"items":[{"name":"x","value":1,"secondary":2}]}`.

## Tests

`make check` runs the full test suite (including trilingual checks), regenerates the chart and diffs it, and runs demo + analyze on the example.

## Privacy

Runs only on 127.0.0.1. No cloud, no telemetry, no external requests; your data never leaves this machine.

## Honest limits

Counts depend on effort, season and detectability; they are not a population census.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
