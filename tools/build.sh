#!/usr/bin/env bash
# Build the Blood simulation to WebAssembly and bundle the client.
#   tools/build.sh          build
#   tools/build.sh check    also run blood test, check and lint
set -euo pipefail
cd "$(dirname "$0")/.."
BLOOD="${BLOOD:-$HOME/.blood/toolchains/v0.0.24/blood}"
if [[ ! -x "$BLOOD" ]]; then BLOOD=$(command -v blood); fi
"$BLOOD" --version | grep -qF "blood 0.0.24 " || { echo "Blood 0.0.24 is required" >&2; exit 1; }
# The compiler cache must live outside the checkout and belong to this game.
if [[ -z "${VARNISH_CACHE:-}" ]]; then
  VARNISH_CACHE=$(mktemp -d "${TMPDIR:-/tmp}/varnish.XXXXXXXX")
  trap 'rm -rf -- "$VARNISH_CACHE"' EXIT
fi
mkdir -p "$VARNISH_CACHE/tmp"
export XDG_CACHE_HOME="$VARNISH_CACHE/cache" BLOOD_DB="$VARNISH_CACHE/db" TMPDIR="$VARNISH_CACHE/tmp"
if [[ "${1:-}" == check ]]; then
  "$BLOOD" test
  "$BLOOD" check
  "$BLOOD" lint
fi
if [[ "${1:-}" != client ]]; then
  "$BLOOD" build sim --emit cdylib --target wasm32-unknown-unknown --release -o "$VARNISH_CACHE/game.wasm"
  node tools/bindings.mjs "$VARNISH_CACHE/game.wasm"
  install -m 644 "$VARNISH_CACHE/game.wasm" docs/play/game.wasm
fi
node tools/bundle.mjs
