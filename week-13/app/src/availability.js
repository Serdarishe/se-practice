// Week 12 - the availability calculation (README 3). Pure: no DOM, never changes the bookings.
// Rule 1 comes from validation.js; rules 2-6 come from booking.js (checkBooking / availabilityReason),
// so the order of the rules is still written in one place only. This file adds the fixed data
// and turns the decision into the contract's output { isAvailable, reasonCode, message }.
import { checkBooking, availabilityReason } from './booking.js';
import { validateRequest, parseTime, formatTime } from './validation.js';

// The fixed data (README 3.1). Fictional room, made-up bookings. Frozen so nothing can change them.
export const ROOM_NAME = 'Room A-101';
export const FIXED_BOOKINGS = Object.freeze([
  Object.freeze({ id: 'B1', start: '10:00', end: '11:00' }),
  Object.freeze({ id: 'B2', start: '14:00', end: '15:00' }),
]);

// [{ id, start: "10:00", end: "11:00" }] -> a NEW list [{ start: 600, end: 660 }] for checkBooking.
function toMinutes(bookings) {
  if (!Array.isArray(bookings)) throw new TypeError('bookings must be a list.');
  return bookings.map(b => {
    const start = parseTime(b && b.start);
    const end = parseTime(b && b.end);
    if (start === null || end === null) throw new TypeError('Every booking needs a start and an end as "HH:MM".');
    return { start, end };
  });
}

function messageFor(reasonCode, request) {
  switch (reasonCode) {
    case 'past_time':    return 'Choose a start time later than now (' + formatTime(request.now) + ').';
    case 'too_long':     return (request.end - request.start) + ' minutes is too long: a booking can last at most 120 minutes. '
                          + 'Choose 120 minutes or less, or split it into two bookings.';
    case 'room_blocked': return ROOM_NAME + ' is blocked.';
    case 'overlap': {
      const hit = checkBooking(request).booking;
      return 'Overlaps the booking ' + formatTime(hit.start) + '-' + formatTime(hit.end) + '.';
    }
    case 'available':    return ROOM_NAME + ' is available ' + formatTime(request.start) + '-' + formatTime(request.end) + '.';
    default:             return 'Enter a duration from 1 to 120 minutes.'; // invalid_time (already caught by validation.js)
  }
}

// checkAvailability - the contract (README 3.2).
// input:  { start: "HH:MM", durationMinutes, roomBlocked: yes/no (default no), now: "HH:MM", bookings (default B1, B2) }
// output: { isAvailable, reasonCode, message }
// reasonCode: 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap' | 'available'
export function checkAvailability({ start, durationMinutes, roomBlocked = 'no', now, bookings = FIXED_BOOKINGS }) {
  const valid = validateRequest({ start, durationMinutes, roomBlocked, now });
  if (!valid.ok) return { isAvailable: false, reasonCode: valid.reasonCode, message: valid.message };

  const request = { ...valid.value, bookings: toMinutes(bookings) };
  const reasonCode = availabilityReason(request);
  return { isAvailable: reasonCode === 'available', reasonCode, message: messageFor(reasonCode, request) };
}
