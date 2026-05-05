# @railloom/eval

> Eval primitives for [`@railloom/core`](https://github.com/Railloom/core) agents.

## Status

**Placeholder.** This package is published to claim the `@railloom/eval` namespace on npm; it currently exports nothing. v0.2+ is in active development.

The minimal eval scorers (`createScorer`, `attachScorer`) ship in [`@railloom/core`](https://github.com/Railloom/core) v0.1 (ETA Q3 2026). Once core v0.1 stabilizes, this package extends that surface with the richer machinery: datasets, regression suites, and CI reporters.

The exact API is genuinely undecided — early-adopter signal from real `@railloom/core` deployments shapes it. We are not promising shape here that we cannot keep.

## Roadmap

- **v0.2** (target: after core v0.1 ships) — Datasets, regression suite runner, baseline persistence, CI reporter.
- **v0.3+** — Drift detection over time-series scores; LLM-as-judge primitives; integration with `@railloom/dashboard`.

For the broader Railloom roadmap (core, dashboard, providers), see [`Railloom/core`](https://github.com/Railloom/core).

## Installation

```sh
bun add @railloom/eval
```

Importing the placeholder prints a one-time warning to `stderr`. Set `RAILLOOM_SILENCE_PLACEHOLDER=1` to silence it (the same flag silences `@railloom/core`'s placeholder warning).

## License

MIT.
