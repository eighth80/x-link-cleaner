#!/usr/bin/env bash
# CHANGELOG.md 에서 해당 버전 항목만 뽑아 dist/release-notes.md 로 저장
# 사용법: bash scripts/release-notes.sh 1.1.1
set -euo pipefail
cd "$(dirname "$0")/.."
VERSION="${1#v}"
mkdir -p dist
awk -v ver="## v$VERSION" '
  $0 == ver { on = 1; next }
  on && /^## v/ { exit }
  on { print }
' CHANGELOG.md > dist/notes-body.md

if ! grep -q '[^[:space:]]' dist/notes-body.md; then
  echo "- 변경 내역 없음 / 変更なし" > dist/notes-body.md
fi

{
  cat dist/notes-body.md
  echo
  echo "---"
  echo "**설치/업데이트:** \`x-param-remover-v$VERSION.zip\` 다운로드 → 압축 해제 → \`chrome://extensions\` → 개발자 모드 → **압축해제된 확장 프로그램을 로드합니다** (업데이트는 기존 폴더에 덮어쓰고 새로고침 ↻)"
  echo
  echo "**インストール/更新:** \`x-param-remover-v$VERSION.zip\` をダウンロード → 解凍 → \`chrome://extensions\` → デベロッパーモード → **パッケージ化されていない拡張機能を読み込む**（更新は既存フォルダに上書きして再読み込み ↻）"
} > dist/release-notes.md
rm dist/notes-body.md
echo "wrote dist/release-notes.md"
