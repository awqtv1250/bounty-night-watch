# Bounty Night Watch

## WeMakeDevs Night Shift

### Omega Agents

- **Scout** – `scout_scan` filters: paid, student, card; dedupe.
- **Verifier** – `verifier_check` deadline + free.

### Checkpoint State

After each item pull‑the‑plug resume.

### Morning Report

`report.md`

### Scripts

```sh
npm install
npm test
npm run run:6h
```

### Environment Variables

- `DURATION_MIN`
- `CYCLE_SEC`

Built with Tirion (Sonar) using free Groq model via local proxy, no payment/card.

Demo script: DEMO.md. Build record: BUILD_LOG.md.

## Status

- Repository: https://github.com/awqtv1250/bounty-night-watch
- SonarQube Cloud project: [awqtv1250_bounty-night-watch](https://sonarcloud.io/project/overview?id=awqtv1250_bounty-night-watch)
  (organization `awqtv1250`, automatic analysis; quality gate OK on main, verified via SonarCloud API)
- Tests: `npm test` — 6/6 passing at build time
- Autonomous run: completed 2026-12-18 23:08 to 2026-12-19 05:17 Asia/Shanghai
  (6 h 09 min, 26 heartbeat cycles, every cycle ok=6 processed=6).
  See RUN_LOG_SUMMARY.md and the full raw log at logs/night-run.log.
- License: MIT
