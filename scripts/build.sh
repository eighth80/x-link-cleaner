#!/usr/bin/env bash
# src/ 폴더를 크롬 확장 zip으로 묶습니다 → dist/x-link-cleaner-v<버전>.zip
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION=$(grep -o '"version": *"[^"]*"' src/manifest.json | sed 's/.*"\([^"]*\)"$/\1/')
mkdir -p dist
rm -f "dist/x-link-cleaner-v$VERSION.zip"
(cd src && zip -qr "../dist/x-link-cleaner-v$VERSION.zip" .)
echo "built dist/x-link-cleaner-v$VERSION.zip"
