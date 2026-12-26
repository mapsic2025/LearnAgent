#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
curl -siS --max-time 15 http://127.0.0.1:8765/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -H 'MCP-Protocol-Version: 2026-07-28' \
  -H 'Mcp-Method: tools/call' \
  -H "Mcp-Name: ${1:-alarm_snapshot}" \
  --data-binary @call.json
