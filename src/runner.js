import fs from 'fs';
import { loadState, saveState, report } from './lib.js';
import { scoutTool, verifierTool, scout, verifier } from './agents.js';

// Environment configuration
const DURATION_MIN = Number(process.env.DURATION_MIN ?? 360); // minutes
const CYCLE_SEC = Number(process.env.CYCLE_SEC ?? 900); // seconds
const STATE_FILE = process.env.STATE_FILE || 'state.json';
const REPORT_FILE = process.env.REPORT_FILE || 'report.md';
const SOURCES_FILE = process.env.SOURCES_FILE || 'data/sources.json';
const ITEM_DELAY_MS = parseInt(process.env.ITEM_DELAY_MS) || 0;

/**
 * Sleep helper that resolves after `ms` milliseconds.
 * @param {number} ms
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Load seed items from the sources file if it exists.
 * Returns an array (empty if file missing or parse error).
 */
function loadSeedItems() {
  try {
    const data = fs.readFileSync(SOURCES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    // If the file does not exist or is invalid, start with empty list.
    return [];
  }
}

/**
 * Write the report for the processed items.
 * @param {Array} okItems
 */
async function writeReport(okItems) { await fs.promises.writeFile(REPORT_FILE, report(okItems)); }

/**
 * Main runner function.
 */
export async function run() {
  const onSignal=(sig)=>{ console.log(`${new Date().toISOString()} ${sig} checkpoint saved, exiting (pull-the-plug safe)`); process.exit(0); };
  process.once('SIGTERM',()=>onSignal('SIGTERM')); process.once('SIGINT',()=>onSignal('SIGINT'));
  console.log(`${new Date().toISOString()} start agents=${scout.spec.id}+${verifier.spec.id} durationMin=${DURATION_MIN} cycleSec=${CYCLE_SEC}`);
  const deadline = Date.now() + DURATION_MIN * 60 * 1000;
  let cycles = 0;
  let processed = new Set();

  // Load persisted state if present.
  const state = loadState(STATE_FILE);
  if (state && Array.isArray(state.processed)) {
    state.processed.forEach((k) => processed.add(k));
  }

  // Initial seed items.
  let seed = loadSeedItems();

  while (Date.now() < deadline) {
    cycles++;
    const scoutResult = await scoutTool.execute({ items: seed });
    const verifierResult = await verifierTool.execute({ items: scoutResult });
    const checked = verifierResult;

    const okItems = checked.filter((i) => i.ok);
    const newProcessed = [];

    for (const item of okItems) {
      const key = item.key || item.url || item.title;
      if (!key || processed.has(key)) continue;
      processed.add(key);
      newProcessed.push(item);
      saveState(STATE_FILE, { processed: Array.from(processed), cycles: (state.cycles||0)+cycles, updatedAt: new Date().toISOString() });
      console.log(`${new Date().toISOString()} checkpoint processed=${processed.size} key=${key}`);
      if (ITEM_DELAY_MS > 0) await sleep(ITEM_DELAY_MS);
    }

    await writeReport(okItems);

    // Heartbeat log
    const iso = new Date().toISOString();
    console.log(`${iso} cycle=${cycles} ok=${okItems.length} processed=${processed.size} agents=${scout.spec.id}+${verifier.spec.id}`);

    // Sleep for CYCLE_SEC seconds in 1‑second steps, checking deadline.
    const end = Date.now() + CYCLE_SEC * 1000;
    while (Date.now() < end && Date.now() < deadline) {
      await sleep(1000);
    }

    // Refresh seed for next loop – keep existing if file unchanged.
    seed = loadSeedItems();
  }

  saveState(STATE_FILE, { processed: Array.from(processed), cycles: (state.cycles||0)+cycles, updatedAt: new Date().toISOString() });
  console.log(`${new Date().toISOString()} done`);
}
