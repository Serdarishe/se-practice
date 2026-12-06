// Week 11 - tests E1-E9 for the Explain availability feature (README Part 5).
// The decision comes from booking.js; explain.js only explains it. Fake adapters live in this file.
import { describe, test, expect } from 'vitest';
import { canBook, availabilityReason } from './booking';
import { explainAvailability, mockAdapter } from './explain';

const NOW = 540; // 09:00
const BOOKINGS = [{ start: 600, end: 660 }]; // 10:00-11:00

const toMinutes = hhmm => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3));

// The same path as the page: the deterministic checker decides, then the explanation is asked for.
function decide(start, end, { blocked = false, roomLabel = 'A101 - Lecture Hall' } = {}) {
  const request = { start: toMinutes(start), end: toMinutes(end), now: NOW, blocked, bookings: BOOKINGS.map(b => ({ ...b })) };
  return { roomLabel, start, end, isAvailable: canBook(request), reasonCode: availabilityReason(request) };
}

// An adapter that counts its calls, to show when it was NOT called.
function countingAdapter() {
  const adapter = async input => { adapter.calls++; return mockAdapter(input); };
  adapter.calls = 0;
  return adapter;
}

describe('E1-E5: the checker decides, the mock explains', () => {
  test('E1 F2: 11:00-12:00 at 09:00 is available and the explanation says available', async () => {
    const input = decide('11:00', '12:00');
    expect(input).toMatchObject({ isAvailable: true, reasonCode: 'available' });
    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result).toMatchObject({ ok: true, source: 'adapter', isAvailable: true, reasonCode: 'available' });
    expect(result.explanation).toMatch(/\bavailable\b/i);
    expect(result.explanation).not.toMatch(/unavailable/i);
  });

  test('E2 F2: 10:30-11:30 overlaps 10:00-11:00; the explanation says unavailable and mentions the overlap', async () => {
    const input = decide('10:30', '11:30');
    expect(input).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result).toMatchObject({ ok: true, source: 'adapter', isAvailable: false, reasonCode: 'overlap' });
    expect(result.explanation).toMatch(/unavailable/i);
    expect(result.explanation).toMatch(/overlap/i);
  });

  test('E3 F1: a blocked room gives room_blocked, and the explanation keeps it unavailable', async () => {
    const input = decide('11:00', '12:00', { blocked: true, roomLabel: 'C310 - Computer Lab' });
    expect(input).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result).toMatchObject({ ok: true, isAvailable: false, reasonCode: 'room_blocked' });
    expect(result.explanation).toMatch(/blocked/i);
  });

  test('E4 F1: 12:30-12:00 is invalid_time', async () => {
    const input = decide('12:30', '12:00');
    expect(input).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result).toMatchObject({ ok: true, isAvailable: false, reasonCode: 'invalid_time' });
    expect(result.explanation).toMatch(/unavailable/i);
  });

  test('E5 F1: 08:00-08:30 at 09:00 is past_time', async () => {
    const input = decide('08:00', '08:30');
    expect(input).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
    const result = await explainAvailability(input, mockAdapter, 1000);
    expect(result).toMatchObject({ ok: true, isAvailable: false, reasonCode: 'past_time' });
  });
});

describe('E6-E7: bad input is rejected before the adapter is called (F3)', () => {
  test('E6 F3: a blank room label is rejected and the adapter is never called', async () => {
    const adapter = countingAdapter();
    const result = await explainAvailability({ ...decide('11:00', '12:00'), roomLabel: '   ' }, adapter, 1000);
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/roomLabel/);
    expect(adapter.calls).toBe(0);
  });

  test('E7 F3: a 500-character room label is rejected and the adapter is never called', async () => {
    const adapter = countingAdapter();
    const result = await explainAvailability({ ...decide('11:00', '12:00'), roomLabel: 'x'.repeat(500) }, adapter, 1000);
    expect(result.ok).toBe(false);
    expect(adapter.calls).toBe(0);
  });
});

describe('E8-E9: a failing model gives the safe fallback (F4)', () => {
  test('E8 F4: an adapter that never answers times out into the fallback, within the timeout', async () => {
    const neverAnswers = () => new Promise(() => {});
    const started = Date.now();
    const result = await explainAvailability(decide('10:30', '11:30'), neverAnswers, 100);
    const took = Date.now() - started;
    expect(result).toMatchObject({ ok: true, source: 'fallback', fallbackReason: 'timeout', isAvailable: false, reasonCode: 'overlap' });
    expect(result.explanation).toMatch(/overlap/i);
    expect(took).toBeGreaterThanOrEqual(90);
    expect(took).toBeLessThan(1000);
  });

  test('E9 F4: an adapter that throws (simulated API failure) gives the fallback and keeps the decision', async () => {
    const throws = async () => { throw new Error('503 Service Unavailable'); };
    const result = await explainAvailability(decide('11:00', '12:00'), throws, 1000);
    expect(result).toMatchObject({ ok: true, source: 'fallback', fallbackReason: 'adapter_error', isAvailable: true, reasonCode: 'available' });
    expect(result.explanation).not.toMatch(/503|Service/);
  });
});

describe('Review fixes (V1, V2)', () => {
  const overlap = { roomLabel: 'A101 - Lecture Hall', start: '10:30', end: '11:30', isAvailable: false, reasonCode: 'overlap' };
  const answer = text => async () => ({ explanation: text });

  test('V1 F2: an answer that gives a different reason than the reason code is rejected into the fallback', async () => {
    const wrongReason = await explainAvailability(overlap, answer('A101 - Lecture Hall is unavailable because the room is blocked.'), 500);
    expect(wrongReason).toMatchObject({ source: 'fallback', fallbackReason: 'invalid_output', reasonCode: 'overlap' });
    const invented = await explainAvailability(overlap, answer('A101 - Lecture Hall is unavailable because Dr. Smith booked it.'), 500);
    expect(invented).toMatchObject({ source: 'fallback', fallbackReason: 'invalid_output' });
    const right = await explainAvailability(overlap, answer('A101 - Lecture Hall is unavailable from 10:30 to 11:30. That time overlaps an existing booking.'), 500);
    expect(right).toMatchObject({ source: 'adapter' });
  });

  test('V2 F2: a short valid room label ("Lab", "A") does not break the check of a correct answer', async () => {
    for (const roomLabel of ['Lab', 'A']) {
      const input = { roomLabel, start: '11:00', end: '12:00', isAvailable: true, reasonCode: 'available' };
      const result = await explainAvailability(input, mockAdapter, 500);
      expect(result).toMatchObject({ source: 'adapter', isAvailable: true });
    }
  });
});
