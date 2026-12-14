#!/bin/sh
# Publish out/ to the gh-pages branch (GitHub Pages serves that branch as-is).
set -e
REPO=$(git remote get-url origin)
TMP=$(mktemp -d)
cp -r out/. "$TMP"
touch "$TMP/.nojekyll"
cd "$TMP"
git init -q -b gh-pages
git add -A
git commit -qm "Deploy $(date -u +%Y-%m-%dT%H:%MZ)"
git push -qf "$REPO" gh-pages
rm -rf "$TMP"
echo "deployed"
