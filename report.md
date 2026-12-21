# Bounty Night Watch — morning report 🌙☕

**Shift:** 2026-12-18 23:08 → 2026-12-19 05:17 (Asia/Shanghai) · 6 h 09 min · 26 cycles
**Crew:** Scout (filters) + Verifier (rechecks), running on Omega. Built with Tirion.
**Boss's rule:** explicitly free only. No entry fees, no card, no student-only traps.

## What we did while you slept
- Ran 26 cycles, 6 listings checked every cycle, checkpointed after each one.
- Kept the shortlist below: every item rechecked for free terms and a live deadline.
- Rejected the paid counterexample in the seed data every single time. It never learns. Neither do we — that's the point.
- SonarQube Cloud quality gate on `main`: **Passed**. We checked. Twice. It's still passed.

## What went wrong (honest corner)
- Our first two long runs died — one after cycle 5, one after the restart. The run that finished was heartbeat-supervised. The raw log keeps the corpses; we didn't edit them out.
- Tirion on a free Groq model hit the 8k TPM wall (413) whenever the context got fat. Small apply-patch steps saved us.
- The local 1.5B model was so slow we benched it. It is still on the bench.
- No LLM runs inside the overnight loop — the tools are deterministic on purpose, so a 3 AM rate limit can't eat your shortlist.

## Needs your attention
- ContextCon (deadline 2027-01-18) still needs your yes/no on registering.
- Everything else below is submitted or queued. Coffee first, decisions second.

## The shortlist
- WeMakeDevs Night Shift — deadline 2026-12-24T02:29:00+08:00 — https://www.wemakedevs.org/hackathons/nightshift
- Sign-Speak IRIS 5 Hackathon — deadline 2027-01-01T12:59:00+08:00
- Cloud9 x JetBrains — deadline 2027-01-13T23:59:00+08:00
- AWS Amplify Hackathon — deadline 2027-01-16T15:59:00+08:00
- ContextCon Remember Everything — deadline 2027-01-18T15:59:00+08:00
- Twilio Voice AI — deadline 2027-01-26T23:59:00+08:00

*Scout and Verifier have clocked out. The paid listings remain at large.*
