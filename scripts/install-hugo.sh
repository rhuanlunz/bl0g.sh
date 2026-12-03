#!/usr/bin/env bash
set -euo pipefail

version=0.147.9
case "$(uname -s):$(uname -m)" in
  Linux:x86_64) platform=linux-amd64 ;;
  Linux:aarch64) platform=linux-arm64 ;;
  Darwin:*) platform=darwin-universal ;;
  *) printf 'Instale Hugo %s para esta plataforma.\n' "$version" >&2; exit 1 ;;
esac

cd "$(dirname "${BASH_SOURCE[0]}")/.."
target="$PWD/.tools"
mkdir -p "$target"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"

archive="hugo_${version}_${platform}.tar.gz"
checksums="hugo_${version}_checksums.txt"
release="https://github.com/gohugoio/hugo/releases/download/v$version"
curl -fsSLO "$release/$archive"
curl -fsSLO "$release/$checksums"
awk -v archive="$archive" '$2 == archive { print }' "$checksums" > SHA256SUMS
shasum -a 256 -c SHA256SUMS
tar -xzf "$archive" hugo
install -m 755 hugo "$target/hugo"
"$target/hugo" version
