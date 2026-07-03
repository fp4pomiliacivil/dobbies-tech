#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="$HOME/.local/node/bin:$PATH"

cd "$ROOT"

echo "==> Building production site..."
npm run build

echo "==> Checking Netlify login..."
if ! netlify status >/dev/null 2>&1; then
  echo "Not logged in. Run: netlify login"
  exit 1
fi

if [[ -n "${NETLIFY_SITE_ID:-}" ]]; then
  echo "==> Using NETLIFY_SITE_ID=$NETLIFY_SITE_ID"
  netlify link --id "$NETLIFY_SITE_ID" 2>/dev/null || true
elif [[ ! -f "$ROOT/.netlify/state.json" ]]; then
  echo "==> Linking site..."
  netlify link --id 26ce1faf-97ed-4626-aaf4-a19a8a5d5004 2>/dev/null || netlify link
fi

echo "==> Deploying to production..."
netlify deploy --prod --dir=dist --message "Deploy from Cursor $(date -u +%Y-%m-%dT%H:%M:%SZ)"

echo "==> Done."
echo "    Live:  https://dobbiestech.com"
echo "    Admin: https://app.netlify.com/projects/dobbies-tech"
