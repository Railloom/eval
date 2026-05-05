// @railloom/eval — placeholder release.
// v0.2+ is in active development. Track the release at https://github.com/Railloom/eval
//
// This package currently exports nothing useful. It is published to claim the
// `@railloom/eval` namespace on npm; once v0.2 of @railloom/core ships, this
// file is replaced by the real entry point. Importing this placeholder is a
// no-op (with a one-time console warning) — calls to any specific export will
// fail with an undefined reference, which is the behavior you want for an
// early adopter.
//
// Minimal eval scorers (`createScorer`, `attachScorer`) ship in @railloom/core
// v0.1. This package is the richer eval surface — datasets, regression suites,
// CI reporters — planned for after core stabilizes.

let warned = false;
function warnOnce() {
  if (warned || typeof process === 'undefined' || process.env?.RAILLOOM_SILENCE_PLACEHOLDER) {
    return;
  }
  warned = true;
  // eslint-disable-next-line no-console
  console.warn(
    '[@railloom/eval] Placeholder release imported. v0.2+ is in development; ' +
    'see https://github.com/Railloom/eval for status. Set RAILLOOM_SILENCE_PLACEHOLDER=1 to silence.',
  );
}

warnOnce();

export {};
