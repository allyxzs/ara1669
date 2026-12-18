<p align="center"><img src="assets/logo.svg" width="120" alt="ara1669 logo"></p>

# ara1669 — Diario de Campo de Ornitología

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

> Registro de observación de aves con notas de comportamiento — local, private, trilingual.

## Qué hace

Registro de observación de aves con notas de comportamiento local y privado. Panel oscuro premium con héroe «binocular field card», interfaz trilingüe EN/PT/ES (inglés por defecto, elección guardada), cero dependencias, solo biblioteca estándar.

- Records: **Observations** × **Watch minutes**, with totals, average, top record and share.
- Built-in calculator: **Observation effort index** (pts).
- Deterministic offline demo (fictional data, reference date 2026-12-18).

![print](assets/print.png)

![chart](assets/grafico.svg)

## Cómo ejecutarlo

```sh
make check
make demo
make serve
```

Abre http://127.0.0.1:16690 tras `make serve`. CLI: `demo`, `analyze exemplo/items.json`, `grafico [ruta]`, `serve`, `--version`, `--lang en|pt|es`.

## Ejemplo (salida real de la demo)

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

`GET /api/health`, `GET /api/demo`, `POST /api/analyze` con `{"items":[{"name":"x","value":1,"secondary":2}]}`.

## Pruebas

`make check` ejecuta todas las pruebas (incluidas las trilingües), regenera el gráfico y verifica el diff, y corre demo + analyze en el ejemplo.

## Privacidad

Funciona solo en 127.0.0.1. Sin nube, sin telemetría, sin peticiones externas; tus datos no salen de esta máquina.

## Límites honestos

Los conteos dependen del esfuerzo, la estación y la detectabilidad; no son un censo poblacional.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
