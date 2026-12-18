#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
rm -f /tmp/bnw-state.json /tmp/bnw-report.md
DURATION_MIN=2 CYCLE_SEC=5 ITEM_DELAY_MS=3000 STATE_FILE=/tmp/bnw-state.json REPORT_FILE=/tmp/bnw-report.md node src/index.js > /tmp/bnw-pullplug.log 2>&1 &
pid=$!; sleep 16; kill -9 $pid; wait $pid 2>/dev/null || true
echo "--- after kill -9 (mid-work) ---"; cat /tmp/bnw-state.json
DURATION_MIN=0.2 CYCLE_SEC=2 STATE_FILE=/tmp/bnw-state.json REPORT_FILE=/tmp/bnw-report.md node src/index.js | tee -a /tmp/bnw-pullplug.log
echo "--- resumed, final state ---"; cat /tmp/bnw-state.json; echo "--- report ---"; cat /tmp/bnw-report.md
