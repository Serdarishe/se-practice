// Week 12 - input validation (README 3.2 and rule 1 of 3.3). Pure: no DOM, never changes its input.
// It turns the page's text into minutes after midnight and owns rule 1 (invalid_time).
// Rules 2-5 are not here: they stay in booking.js (checkBooking), called by availability.js.

export const END_OF_DAY = 1440; // 24:00 in minutes

const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/; // 00:00-23:59, the same day
const NUMBER = /^[+-]?\d+(?:\.\d+)?$/;      // plain decimal text only ("60", "30.5", "-5")

// "11:30" -> 690, or null when the text is not a time "HH:MM".
export function parseTime(text) {
  if (typeof text !== 'string') return null;
  const m = HHMM.exec(text.trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

// 690 -> "11:30", 1440 -> "24:00".
export function formatTime(minutes) {
  return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
}

// 60 or "60" -> 60; "", "abc", "1e2", null -> NaN. The page gives a string, the tests give a number.
export function parseDuration(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && NUMBER.test(value.trim())) return Number(value.trim());
  return NaN;
}

// roomBlocked is yes / no in the contract; true / false is accepted too (the page's checkbox).
export function parseRoomBlocked(value) {
  if (value === true || value === 'yes') return true;
  if (value === false || value === 'no') return false;
  return null;
}

function invalid(message) {
  return { ok: false, reasonCode: 'invalid_time', message };
}

// validateRequest - rule 1 and the input format.
// returns { ok: true, value: { start, end, now, blocked } }   (times in minutes, end = start + duration)
//      or { ok: false, reasonCode: 'invalid_time', message }  (SC2, SC6)
// Throws TypeError only for a programming error (roomBlocked not yes/no/true/false): the user cannot cause it.
export function validateRequest({ start, durationMinutes, roomBlocked, now }) {
  const blocked = parseRoomBlocked(roomBlocked);
  if (blocked === null) throw new TypeError('roomBlocked must be "yes", "no", true or false.');

  const nowMin = parseTime(now);
  if (nowMin === null) return invalid('Enter the current time as HH:MM.');
  const startMin = parseTime(start);
  if (startMin === null) return invalid('Enter a start time as HH:MM.');

  const duration = parseDuration(durationMinutes);
  if (!Number.isInteger(duration) || duration <= 0) return invalid('Enter a duration from 1 to 120 minutes.');
  if (startMin + duration > END_OF_DAY) return invalid('The booking must end by 24:00 on the same day.');

  return { ok: true, value: { start: startMin, end: startMin + duration, now: nowMin, blocked } };
}
