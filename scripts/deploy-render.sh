#!/usr/bin/env bash
# Deploy or create the sajjeez web service on Render.
# Requires: RENDER_API_KEY (https://dashboard.render.com/u/settings#api-keys)
set -euo pipefail

if [[ -z "${RENDER_API_KEY:-}" ]]; then
  echo "Missing RENDER_API_KEY. Create one at https://dashboard.render.com/u/settings#api-keys"
  exit 1
fi

REPO="https://github.com/Atif1299/sajjeez"
OWNER_ID="${RENDER_OWNER_ID:-}"

# Resolve owner if not set
if [[ -z "$OWNER_ID" ]]; then
  OWNER_ID=$(curl -s -H "Authorization: Bearer $RENDER_API_KEY" \
    https://api.render.com/v1/owners | python -c "import sys,json; d=json.load(sys.stdin); print(d[0]['owner']['id'] if d else '')")
fi

if [[ -z "$OWNER_ID" ]]; then
  echo "Could not resolve Render owner id"
  exit 1
fi

echo "Owner: $OWNER_ID"

# Check existing services
EXISTING=$(curl -s -H "Authorization: Bearer $RENDER_API_KEY" \
  "https://api.render.com/v1/services?name=sajjeez&limit=20")

SERVICE_ID=$(echo "$EXISTING" | python -c "import sys,json
try:
  d=json.load(sys.stdin)
  for row in d:
    s=row.get('service') or row
    if s.get('name')=='sajjeez':
      print(s.get('id','')); break
except Exception:
  pass
")

if [[ -n "$SERVICE_ID" ]]; then
  echo "Service exists: $SERVICE_ID — triggering deploy"
  curl -s -X POST -H "Authorization: Bearer $RENDER_API_KEY" \
    -H "Content-Type: application/json" \
    "https://api.render.com/v1/services/$SERVICE_ID/deploys" \
    -d '{}'
  echo
  echo "Live URL: https://sajjeez.onrender.com"
  exit 0
fi

echo "Creating service sajjeez..."
curl -s -X POST "https://api.render.com/v1/services" \
  -H "Authorization: Bearer $RENDER_API_KEY" \
  -H "Content-Type: application/json" \
  -d "{
    \"type\": \"web_service\",
    \"name\": \"sajjeez\",
    \"ownerId\": \"$OWNER_ID\",
    \"repo\": \"$REPO\",
    \"branch\": \"main\",
    \"autoDeploy\": \"yes\",
    \"serviceDetails\": {
      \"env\": \"node\",
      \"plan\": \"free\",
      \"region\": \"oregon\",
      \"buildCommand\": \"npm ci && npm run build\",
      \"startCommand\": \"npm start\",
      \"envSpecificDetails\": {
        \"buildCommand\": \"npm ci && npm run build\",
        \"startCommand\": \"npm start\"
      }
    }
  }"

echo
echo "Service create requested. URL will be: https://sajjeez.onrender.com"
