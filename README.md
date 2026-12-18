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

SonarQube Cloud: sonar-project.properties + .github/workflows/sonar.yml (link pending repo + SONAR_TOKEN secret).
Demo script: DEMO.md. Build record: BUILD_LOG.md.
