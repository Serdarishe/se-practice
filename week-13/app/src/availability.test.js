// Week 12 - the eight cases T1-T8 (README 3.5) for the common contract, plus rule-order checks.
// Expected values come from README 3.3 and 3.5, not from the code.
import { describe, test, expect } from 'vitest';
import { checkAvailability, FIXED_BOOKINGS } from './availability';

const NOW = '09:00';
const B1_B2 = [{ id: 'B1', start: '10:00', end: '11:00' }, { id: 'B2', start: '14:00', end: '15:00' }];

// One plain (not frozen) copy of B1 and B2, shared by T1-T7, so T8 can see any change they made.
const bookings = structuredClone(B1_B2);

function check(start, durationMinutes, roomBlocked = 'no') {
  return checkAvailability({ start, durationMinutes, roomBlocked, now: NOW, bookings });
}

const CASES = {
  T1: () => check('11:30', 60),
  T2: () => check('10:30', 60),
  T3: () => check('11:30', 60, 'yes'),
  T4: () => check('11:30', 0),
  T5: () => check('11:30', 121),
  T6: () => check('08:00', 30),
  T7: () => check('13:00', 60),
};

describe('T1-T8: the eight cases of README 3.5 (now 09:00, B1 10:00-11:00, B2 14:00-15:00)', () => {
  test('T1 SC5: 11:30 + 60 min is a free interval -> Available, available', () => {
    expect(CASES.T1()).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 11:30-12:30.' });
  });

  test('T2 SC3: 10:30 + 60 min overlaps B1 10:00-11:00 -> Unavailable, overlap', () => {
    expect(CASES.T2()).toEqual({ isAvailable: false, reasonCode: 'overlap', message: 'Overlaps the booking 10:00-11:00.' });
  });

  test('T3 SC4: 11:30 + 60 min with roomBlocked = yes -> Unavailable, room_blocked', () => {
    expect(CASES.T3()).toEqual({ isAvailable: false, reasonCode: 'room_blocked', message: 'Room A-101 is blocked.' });
  });

  test('T4 SC2 SC6: 11:30 + 0 min -> validation error, invalid_time', () => {
    expect(CASES.T4()).toEqual({ isAvailable: false, reasonCode: 'invalid_time', message: 'Enter a duration from 1 to 120 minutes.' });
  });

  test('T5 SC2 SC6: 11:30 + 121 min -> validation error, too_long', () => {
    expect(CASES.T5()).toEqual({
      isAvailable: false, reasonCode: 'too_long',
      message: '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.',
    });
  });

  test('T6 SC1 SC6: 08:00 + 30 min at 09:00 -> validation error, past_time', () => {
    expect(CASES.T6()).toEqual({ isAvailable: false, reasonCode: 'past_time', message: 'Choose a start time later than now (09:00).' });
  });

  test('T7 SC3: 13:00 + 60 min ends exactly when B2 starts (touching) -> Available, available', () => {
    expect(CASES.T7()).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 13:00-14:00.' });
  });

  test('T8 SC5: after T1-T7 the bookings are still exactly B1 and B2 (unchanged)', () => {
    // Run T1-T7 once more here, so T8 also holds when it is run on its own (vitest -t T8).
    for (const run of Object.values(CASES)) run();
    expect(bookings).toStrictEqual(B1_B2);
    expect(FIXED_BOOKINGS).toStrictEqual(B1_B2);
  });
});

describe('Rule order and rule 1 details (README 3.3)', () => {
  test('R1 rule 1 before 2: 08:00 + 0 min is invalid_time, not past_time', () => {
    expect(check('08:00', 0).reasonCode).toBe('invalid_time');
  });

  test('R2 rule 2 before 3: 08:00 + 121 min is past_time, not too_long', () => {
    expect(check('08:00', 121).reasonCode).toBe('past_time');
  });

  test('R3 rule 4 before 5: 10:30 + 60 min in a blocked room is room_blocked, not overlap', () => {
    expect(check('10:30', 60, 'yes').reasonCode).toBe('room_blocked');
  });

  test('R4 rule 1: a duration that is not a whole number (30.5, "abc", "") is invalid_time', () => {
    for (const d of [30.5, 'abc', '', -5]) expect(check('11:30', d).reasonCode).toBe('invalid_time');
  });

  test('R5 rule 1: 23:30 + 60 min ends after 24:00 and is invalid_time; 22:00 + 120 ends at 24:00 and is available', () => {
    expect(check('23:30', 60).reasonCode).toBe('invalid_time');
    expect(check('22:00', 120)).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 22:00-24:00.' });
  });

  test('R6 SC6: an empty or malformed start time gets invalid_time with its own message', () => {
    expect(check('', 60)).toEqual({ isAvailable: false, reasonCode: 'invalid_time', message: 'Enter a start time as HH:MM.' });
    expect(check('25:00', 60).reasonCode).toBe('invalid_time');
  });

  test('R7 the page form: the duration as text "60" and roomBlocked true/false work like 60 and yes/no', () => {
    expect(checkAvailability({ start: '11:30', durationMinutes: '60', roomBlocked: false, now: NOW })).toEqual(CASES.T1());
    expect(checkAvailability({ start: '11:30', durationMinutes: '60', roomBlocked: true, now: NOW }).reasonCode).toBe('room_blocked');
  });
});

describe('Week 13 regression: the 121-minute message (C2, C3)', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const r = check('11:30', 121);
    expect(r.reasonCode).toBe('too_long');
    expect(r.isAvailable).toBe(false);
    expect(r.message).toContain('121 minutes');            // what was entered
    expect(r.message).toContain('at most 120 minutes');    // the limit
    expect(r.message).toContain('Choose 120 minutes or less'); // what to do
    expect(r.message).not.toContain('split'); // review on #22: splitting is not a safe advice
  });

  test('C2: 120 minutes is still available (the limit itself is allowed)', () => {
    expect(check('11:30', 120)).toEqual({ isAvailable: true, reasonCode: 'available', message: 'Room A-101 is available 11:30-13:30.' });
  });
});
