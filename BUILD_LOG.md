# Build log (honest record)
- Tirion 0.5.0.983 (Sonar free beta), provider profile lmstudio -> local Groq proxy 127.0.0.1:1234 -> openai/gpt-oss-120b (free tier, TPM 8000, apply_patch-only toolset, ~1 min gaps). No payment/card.
- Tirion authored: src/lib.js (sess_987e9b3213781dfa), src/agents.js (sess_67f38016b88587dd), src/runner.js (sess_d947947e33964da1), README (see logs/tirion-build-*.log).
- Human/agent review fixes after Tirion: expired-deadline handling in lib.js, cycles persistence + heartbeat ids + SIGTERM in runner.js, entry src/index.js, tests, scripts, seed data, Sonar config.
- Omega: @future-agi/omega-sdk/core/memory 1.5.0, agents scout+verifier with tools scout_scan/verifier_check.
- Tests: npm test 6/6. Pull-the-plug: logs/pull-plug-test.log (kill -9 at 3/6, resume completed 6/6).
- 6h autonomous run: scripts/run-6h.sh, log logs/night-run.log (real run, not fabricated).
