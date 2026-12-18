// Utility library
import fs from 'node:fs';

/**
 * Determine if an item is free.
 * Returns false if item.free === false or title/terms contain certain keywords.
 */
export function isFree(item) {
  if (item.free === false) return false;
  const text = `${item.title || ''} ${item.terms || ''}`.toLowerCase();
  const pattern = /entry fee|student.only|credit card|deposit|stake|kyc/i;
  return !pattern.test(text);
}

/**
 * Deduplicate items by url or title.
 */
export function dedupe(items) {
  const seen = new Set();
  return items.filter(item => {
    const key = item.url || item.title;
    if (!key) return true;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Calculate days left until deadline.
 * Returns null for invalid dates, otherwise ceil of days.
 */
export function daysLeft(deadline, now = new Date()) {
  const d = new Date(deadline);
  if (isNaN(d)) return null;
  const diff = d - now;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * Verify an item, adding ok and reason fields.
 */
export function verify(item, now = new Date()) {
  const result = { ...item };
  const free = isFree(item);
  const dl = daysLeft(item.deadline, now);
  if (!free) {
    result.ok = false;
    result.reason = 'Item not free';
    return result;
  }
  if (dl === null) {
    result.ok = false;
    result.reason = 'Invalid deadline';
    return result;
  }
  if (dl < 0) { result.ok=false; result.reason='Deadline passed'; return result; }
  result.ok = true;
  result.reason = 'free and deadline open';
  return result;
}

/**
 * Load state from a JSON file.
 */
export function loadState(file) {
  try {
    const data = fs.readFileSync(file, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    return { processed: [], cycles: 0 };
  }
}

/**
 * Save state atomically using a temporary file.
 */
export function saveState(file, state) {
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

/**
 * Generate a markdown report of items sorted by deadline.
 */
export function report(items, now = new Date()) {
  const sorted = items.slice().sort((a, b) => {
    const da = new Date(a.deadline);
    const db = new Date(b.deadline);
    return da - db;
  });
  const lines = sorted.map(item => {
    const dl = daysLeft(item.deadline, now);
    return `- ${item.title || 'Untitled'} — deadline ${item.deadline} (${dl} days left)${item.url ? ' — '+item.url : ''}`;
  });
  return '# Bounty Night Watch morning report\n\n'+lines.join('\n')+'\n';
}
