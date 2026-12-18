# WeMakeDevs Night Shift — submission draft (DO NOT SUBMIT YET)

Deadline: 2026-12-23 23:59 IST = 2026-12-24 02:29 Asia/Shanghai.
Official requirements (wemakedevs.org/hackathons/nightshift + /rules):
public repo started during hackathon with README + open-source license,
SonarQube Cloud link with quality gate passing on main, run log showing
6+ unattended hours, demo video <= 3 min showing Tirion + agents +
pull-the-plug, feedback form on Tirion and Omega.

## Form fields (draft)
- Project name: Bounty Night Watch
- Tagline: Two Omega agents that screen free bounties overnight and
  wake you with a verified shortlist.
- Description: Bounty Night Watch is a small agent team for people who
  hunt free hackathons and bounties. Scout scans listings and filters
  out anything paid, student-only or card-required, then dedupes.
  Verifier independently rechecks free terms and deadlines before an
  item reaches the morning report. State is checkpointed after every
  item, so a hard kill mid-work resumes with no duplicates and nothing
  lost. Built with Tirion on a free Groq model (no card), run on Omega,
  checked by SonarQube Cloud on every push.
- GitHub repo: https://github.com/awqtv1250/bounty-night-watch
- SonarQube Cloud: https://sonarcloud.io/project/overview?id=awqtv1250_bounty-night-watch
  (quality gate OK on main, verified via SonarCloud API 2026-12-19)
- Run log: https://github.com/awqtv1250/bounty-night-watch/blob/main/logs/night-run.log
  Summary: RUN_LOG_SUMMARY.md — 2026-12-18 23:08 to 2026-12-19 05:17
  Asia/Shanghai, 6 h 09 min, 26 cycles, ok=6 every cycle.
- Demo video: <PENDING YouTube link — user uploads
  bounty-night-watch-demo.mp4 per UPLOAD-PACKAGE.md, 97 seconds>
- Team: solo

## Feedback form draft — Tirion
- What worked: apply_patch-only small steps were reliable once the
  toolset was trimmed; session logs made the build auditable; free
  beta with bring-your-own model kept cost at zero.
- What broke: with a free-tier model (Groq TPM 8000) the full tool
  context (~10k tokens) exceeded the rate limit and returned 413;
  tool-call schema validation occasionally failed on a null plan_id,
  needing retries; local 1.5B Ollama model was far too slow for
  Tirion's context size.
- What's missing: a low-context / small-model mode that trims tool
  schemas automatically; clearer guidance for free-tier providers;
  a one-command export of build session logs for hackathon proof.

## Feedback form draft — Omega
- What worked: two-agent Scout/Verifier split was easy to express;
  tools (scout_scan, verifier_check) mapped cleanly to the workflow;
  deterministic tools made the overnight run predictable and free.
- What broke: little documentation for long unattended runs and
  heartbeat/checkpoint patterns; we hand-rolled checkpoint state and
  the 15-minute launcher ourselves.
- What's missing: built-in checkpoint/resume helpers and a run-log
  format for multi-hour runs; examples of scheduled/heartbeat agents;
  clearer versioning (npm "latest" moved during the hackathon).

## Remaining before final submission
1. User uploads demo video to YouTube (public) and sends the link.
2. Paste link above; user confirms; only then submit the form.
