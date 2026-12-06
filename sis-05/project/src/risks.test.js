// Tests for the risks in sis-05/report.md section 6. Names start with the risk ID.
// They live in their own file because availability.test.js already has tests named R1-R7.
import { test, expect, vi, afterEach } from 'vitest';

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
