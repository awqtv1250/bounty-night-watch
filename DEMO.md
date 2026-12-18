# Demo video script (≤3 min, no face)
0:00 Title: Bounty Night Watch — two Omega agents on night duty (WeMakeDevs Night Shift).
0:15 Problem: free bounties hide among paid/student/card-required listings; checking nightly is manual.
0:35 Tirion build: show logs/tirion-build-*.log + src/lib.js, src/agents.js, src/runner.js (Tirion sessions, apply_patch).
1:00 Agents: Scout scout_scan filters/dedupes; Verifier verifier_check rechecks free terms + deadline. Show npm test 6/6.
1:30 Run: npm run run:6h, heartbeat log lines cycle/ok/processed agents=scout+verifier, report.md morning report.
2:00 Pull-the-plug: npm run pull-plug — kill -9 mid-work (3/6 checkpointed in state.json), restart resumes remaining, no duplicates.
2:40 SonarQube Cloud quality gate (once linked) + closing: free model via Groq, no card, checkpointed overnight.
Upload: public YouTube, title "Bounty Night Watch — Omega agents on night duty | WeMakeDevs Night Shift", description includes repo + Sonar links, disclose AI assistance.
