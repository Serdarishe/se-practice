// Input validation: turns raw form values into clean values, or null when invalid.
// No state here and no messages; the core logic decides what to answer.

const STUDENT_ID_PATTERN = /^S[0-9]{3}$/;
const SEATS_TEXT_PATTERN = /^[0-9]+$/;

export const MIN_SEATS = 1;
export const MAX_SEATS = 4;

// Returns the trimmed ID ("S201") when it is the letter S and 3 digits, otherwise null.
export function parseStudentId(raw) {
  if (typeof raw !== "string") {
    return null;
  }
  const id = raw.trim();
  return STUDENT_ID_PATTERN.test(id) ? id : null;
}

// Returns a whole number from 1 to 4, otherwise null.
// Accepts a number (2) or a string from a form ("2", " 2 "). Rejects "two", "2.5", "", "-1", "1e0".
export function parseSeats(raw) {
  let value;
  if (typeof raw === "number") {
    value = raw;
  } else if (typeof raw === "string") {
    const text = raw.trim();
    if (!SEATS_TEXT_PATTERN.test(text)) {
      return null;
    }
    value = Number(text);
  } else {
    return null;
  }
  if (!Number.isInteger(value) || value < MIN_SEATS || value > MAX_SEATS) {
    return null;
  }
  return value;
}
