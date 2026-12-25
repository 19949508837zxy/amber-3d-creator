#!/usr/bin/env bash
# Build the static site and force-push dist/ to the gh-pages branch.
# GitHub Pages serves that branch at https://<user>.github.io/<repo>/.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

ORIGIN="$(git remote get-url origin)"
NAME="$(git config user.name)"
EMAIL="$(git config user.email)"

npm run build
touch dist/.nojekyll

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -R dist/. "$TMP"/
cd "$TMP"

git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy Amber portfolio to GitHub Pages"
git push -f "$ORIGIN" gh-pages:gh-pages

echo "Deployed gh-pages to $ORIGIN"
