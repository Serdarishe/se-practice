// Tests for the risks in sis-05/report.md section 6. Names start with the risk ID.
// They live in their own file because availability.test.js already has tests named R1-R7.
import { test, expect, vi, afterEach } from 'vitest';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

afterEach(() => { vi.useRealTimers(); delete globalThis.document; });

// A tiny stand-in for the page: only what main.js touches. "now" starts as the HTML value 09:00.
function fakePage() {
  const els = {};
  const el = value => ({ value, textContent: '', className: '', hidden: false, checked: false,
    addEventListener() {}, replaceChildren() {} });
  globalThis.document = { getElementById: id => (els[id] ??= el(id === 'now' ? '09:00' : '')), createElement: () => el('') };
  return els;
}

test('R1 the page fills "Current time" from the real clock (16:51), not a fixed 09:00', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });          // only Date, so module loading is not affected
  vi.setSystemTime(new Date(2026, 11, 2, 16, 51)); // local time, so the time zone does not matter
  fakePage();
  vi.resetModules();
  await import('./main.js');
  expect(document.getElementById('now').value).toBe('16:51'); // the field as the page leaves it after loading
});

const PROJECT = fileURLToPath(new URL('..', import.meta.url));
// true when git would ignore the path (check-ignore exits 0), false when "git add -A" would take it.
const ignored = path => spawnSync('git', ['check-ignore', '-q', path], { cwd: PROJECT }).status === 0;

test('R2 git ignores node_modules/, dist/ and .env files, but not the source', () => {
  for (const p of ['node_modules/vite/package.json', 'dist/index.html', '.env', '.env.local']) expect(ignored(p), p).toBe(true);
  for (const p of ['src/main.js', 'index.html', 'package-lock.json']) expect(ignored(p), p).toBe(false);
});
