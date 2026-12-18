#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p logs
# ensure Groq proxy for optional model use (no key in repo; vault surrogate)
curl -s -m 2 http://127.0.0.1:1234/v1/models >/dev/null 2>&1 || nohup python3 tools/groq_proxy.py >logs/groq-proxy.log 2>&1 &
export DURATION_MIN="${DURATION_MIN:-360}" CYCLE_SEC="${CYCLE_SEC:-900}"
echo "$(date -Is) starting 6h run DURATION_MIN=$DURATION_MIN CYCLE_SEC=$CYCLE_SEC" | tee -a logs/night-run.log
exec node src/index.js 2>&1 | tee -a logs/night-run.log
