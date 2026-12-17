#!/usr/bin/env bash
# Run the workflow's activation payload against disposable files only. No SSH.
set -euo pipefail
cd "$(dirname "$0")/.."
fixture="$(mktemp -d)"
trap 'rm -rf -- "$fixture"' EXIT
workflow=.github/workflows/deploy-mochahost.yml
awk '/cat > .*cubafood-activate.sh <<./ {copy=1; next}
     copy && /^          REMOTE$/ {exit}
     copy {sub(/^          /,""); print}' "$workflow" > "$fixture/activate.sh"
test -s "$fixture/activate.sh"
bash -n "$fixture/activate.sh"
bash -n deploy/mochahost/automatic-rollback.sh

export APP_ROOT="$fixture/site"
export RELEASE_SHA=0123456789abcdef0123456789abcdef01234567
export RELEASE_ID="$RELEASE_SHA-123-2"
old_sha=abcdeabcdeabcdeabcdeabcdeabcdeabcdeabcde
old="$APP_ROOT/releases/$old_sha-99"
candidate="$APP_ROOT/releases/$RELEASE_ID"
archive="$APP_ROOT/incoming/cubafood-$RELEASE_ID.tar.gz"
mkdir -p "$APP_ROOT/incoming" "$old/server" "$fixture/build/server" "$fixture/build/public/media/cubafood"
echo "old" > "$old/server/index.mjs"
echo "$old_sha" > "$old/RELEASE_SHA"
ln -s "$old" "$APP_ROOT/current"
echo "candidate" > "$fixture/build/server/index.mjs"
echo "$RELEASE_SHA" > "$fixture/build/RELEASE_SHA"
for i in 1 2 3 4 5; do
  for ext in .mp4 -poster.jpg; do
    echo fixture > "$fixture/build/public/media/cubafood/field-$i$ext"
  done
done

assert_refused() {
  local before
  before="$(readlink "$APP_ROOT/current")"
  rm -f "$APP_ROOT/tmp/restart.txt"
  if bash deploy/mochahost/automatic-rollback.sh > "$fixture/result" 2>/dev/null; then
    echo "Unsafe rollback was accepted: $1" >&2
    exit 1
  fi
  test ! -s "$fixture/result"
  test "$(readlink "$APP_ROOT/current")" = "$before"
  test ! -e "$APP_ROOT/tmp/restart.txt"
}

# An activation failure before the switch must leave the service untouched.
ln -s "$old" "$APP_ROOT/previous"
assert_refused "no activation"
tar -czf "$archive" -C "$fixture/build" .
bash "$fixture/activate.sh"
test "$(readlink "$APP_ROOT/current")" = "$candidate"
test "$(readlink "$APP_ROOT/previous")" = "$old"
test "$(cat "$candidate/.rollback-target")" = "$old"

# SSH retry with a redundant upload keeps both the original tree and predecessor.
echo preserved > "$candidate/proof"
echo "do not re-extract" > "$archive"
bash "$fixture/activate.sh"
test -s "$candidate/proof"
test "$(readlink "$APP_ROOT/previous")" = "$old"
mkdir "$APP_ROOT/.manual-release.lock"
assert_refused "operator lock"
rmdir "$APP_ROOT/.manual-release.lock"
RELEASE_ID="$RELEASE_SHA-123-1" assert_refused "different attempt, same SHA"
ln -sfn "$candidate" "$APP_ROOT/previous"
assert_refused "self-reference"
ln -sfn "$fixture/build" "$APP_ROOT/previous"
assert_refused "outside release tree"
rm "$APP_ROOT/previous"
assert_refused "missing predecessor"
ln -s "$old" "$APP_ROOT/previous"
echo "$RELEASE_SHA" > "$old/RELEASE_SHA"
assert_refused "mismatched marker"
echo "$old_sha" > "$old/RELEASE_SHA"
test "$(bash deploy/mochahost/automatic-rollback.sh)" = "$old_sha"
test "$(readlink "$APP_ROOT/current")" = "$old"
test -f "$APP_ROOT/tmp/restart.txt"
test -s "$candidate/proof"
assert_refused "already restored"

# Run only the public-verification shell block with a local HTTP fixture.
awk '/^      - name: Verify rollback health$/ {block=1; next}
     block && /^        run: / {copy=1; next}
     copy && /^      - name:/ {exit}
     copy {sub(/^          /,""); print}' "$workflow" > "$fixture/health.sh"
test -s "$fixture/health.sh"
export EXPECTED_PREVIOUS_SHA="$old_sha" CUBAFOOD_PRODUCTION_URL=https://fixture.invalid
export fixture
curl() { test "${@: -2:1}" = "-o" && cp "$fixture/response" "${!#}"; }
sleep() { :; }
export -f curl sleep
for value in null "\"$RELEASE_SHA\""; do
  echo "{\"ok\":true,\"service\":\"cubafood-web\",\"release_sha\":$value}" > "$fixture/response"
  if bash "$fixture/health.sh" >/dev/null 2>&1; then
    echo "Accepted a stale or unversioned public response" >&2
    exit 1
  fi
done
echo "{\"ok\":true,\"service\":\"cubafood-web\",\"release_sha\":\"$old_sha\"}" > "$fixture/response"
bash "$fixture/health.sh"
echo "PASS: automatic rollback, retry safety, release ownership and exact public SHA."
