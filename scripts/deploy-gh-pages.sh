#!/usr/bin/env bash
# Manual fallback for the GitHub Action (.github/workflows/deploy.yml):
# build with dummy data (development config) and publish to the gh-pages branch.
# Site: https://iashish027.github.io/Sence-hackathon/
set -euo pipefail

REPO_URL="${REPO_URL:-git@github.com:iashish027/Sence-hackathon.git}"
BASE_HREF="${BASE_HREF:-/Sence-hackathon/}"
OUT="dist/ghpages/browser"

cd "$(dirname "$0")/.."

# MSYS_NO_PATHCONV stops Git Bash on Windows from rewriting "/Sence-hackathon/"
# into a Windows filesystem path.
MSYS_NO_PATHCONV=1 npx ng build --configuration development --output-hashing all --base-href "$BASE_HREF" --output-path dist/ghpages

grep -q "<base href=\"$BASE_HREF\">" "$OUT/index.html" || { echo "base href mismatch in $OUT/index.html" >&2; exit 1; }

# SPA fallback: GitHub Pages serves 404.html for unknown paths, so deep links
# (e.g. /Sence-hackathon/inbox) still boot the Angular router.
cp "$OUT/index.html" "$OUT/404.html"
touch "$OUT/.nojekyll"

cd "$OUT"
rm -rf .git
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)"
git push -f "$REPO_URL" gh-pages
rm -rf .git
echo "Deployed to https://iashish027.github.io/Sence-hackathon/"
