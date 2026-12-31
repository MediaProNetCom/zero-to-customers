#!/bin/sh
# Commits only the named skills, with a catalog that lists only what is committed.
#   sh scripts/commit-ready.sh "message" skill [skill ...]
set -e
msg=$1; shift
for s in "$@"; do git add "skills/$s"; done
tmp=$(mktemp -d); git checkout-index -a --prefix="$tmp/"
(cd "$tmp" && node scripts/validate.mjs --write)
cp "$tmp/catalog.json" catalog.json; git add catalog.json
git commit -qm "$msg"
