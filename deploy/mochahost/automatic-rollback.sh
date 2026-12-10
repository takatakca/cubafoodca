#!/usr/bin/env bash
# Called over SSH via bash -s. Only a completed rollback writes a SHA to stdout.
set -euo pipefail

refuse() {
  echo "Automatic rollback refused: $1" >&2
  exit 3
}

[[ "${RELEASE_ID:-}" =~ ^[a-f0-9]{40}-[0-9]+-[0-9]+$ ]] || refuse "invalid release ID"
[[ "${APP_ROOT:-}" = /* ]] || refuse "invalid app root"
root="$(readlink -e "$APP_ROOT")"
[[ -d "$root/releases" && ! -L "$root/releases" ]] || refuse "invalid releases directory"
mkdir "$root/.manual-release.lock" || refuse "another release operation holds the lock"
trap 'rmdir "$root/.manual-release.lock"' EXIT

candidate="$root/releases/$RELEASE_ID"
# Includes failures before activation, another owner's cutover, and a lost
# response after an earlier rollback. None of these permits a second switch.
[[ -L "$root/current" && "$(readlink -e "$root/current")" = "$candidate" ]] ||
  refuse "current is not this attempt"
[[ ! -L "$candidate/.rollback-target" && -s "$candidate/.rollback-target" ]] ||
  refuse "missing predecessor record"
previous="$(cat "$candidate/.rollback-target")"
id="${previous##*/}"
[[ "$id" =~ ^[a-f0-9]{40}(-[0-9]+){0,2}$ && "$id" != "$RELEASE_ID" ]] ||
  refuse "no distinct predecessor"
[[ "$previous" = "$root/releases/$id" && -L "$root/previous" &&
   "$(readlink -e "$root/previous")" = "$previous" ]] ||
  refuse "previous is not the pinned release"
[[ -s "$previous/server/index.mjs" && -f "$previous/RELEASE_SHA" &&
   ! -L "$previous/RELEASE_SHA" ]] || refuse "missing server or marker"
sha="$(cat "$previous/RELEASE_SHA")"
[[ "$sha" = "${id%%-*}" && ! "$sha" =~ ^0+$ ]] || refuse "previous SHA mismatch"

mkdir -p "$root/tmp"
ln -sfnT "$previous" "$root/current.new"
mv -Tf "$root/current.new" "$root/current"
test "$(readlink -e "$root/current")" = "$previous"
touch "$root/tmp/restart.txt"
printf '%s\n' "$sha"
