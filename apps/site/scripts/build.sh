#!/usr/bin/env bash
set -euo pipefail
version=0.23.6
archive="zola-v${version}-x86_64-unknown-linux-musl.tar.gz"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -fsSL --retry 3 "https://github.com/getzola/zola/releases/download/v${version}/${archive}" -o "$tmp/$archive"
echo "7d77a4220a4f699cba2fc0e0c7859f780e887e269159ad4fab90e11ea16c906f  $tmp/$archive" | sha256sum -c -
tar -xzf "$tmp/$archive" -C "$tmp"
if [[ -n "${UNSPLASH_ACCESS_KEY:-}" && -n "${UNSPLASH_USERNAME:-}" ]]; then
  node --experimental-strip-types scripts/fetch_unsplash.ts || echo "Using the committed photo gallery." >&2
fi
PATH="$tmp:$PATH" npm run build
