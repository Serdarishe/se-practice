// T1-T10 from report.md section 5, and the F1 rule-order tests (finding 1 in report.md 6.2).
// Every case starts from the fixed data (6 seats left).
// Seats are passed as strings, the way the form on the page sends them.

import { test } from "node:test";
import assert from "node:assert/strict";
import { createInitialState, reserve } from "../src/reservations.js";

// Checks a rejected request: the result, and that the state did not change at all.
function assertRejected(state, answer, code, message, left) {
  assert.equal(answer.result.status, "rejected");
  assert.equal(answer.result.code, code);
  assert.equal(answer.result.message, message);
  assert.equal(answer.result.seatsLeft, left);
  assert.equal(answer.state, state);
}

test("T1 normal: S201, 2 is reserved, 4 left", () => {
  const start = createInitialState();
  const before = structuredClone(start);
  const a = reserve(start, "S201", "2");
  assert.equal(a.result.status, "reserved");
  assert.equal(a.result.code, "reserved");
  assert.equal(a.result.message, "Reserved: S201, 2 seat(s). Seats left: 4.");
  assert.equal(a.result.seatsLeft, 4);
  assert.deepEqual(a.state.reservations.at(-1), { studentId: "S201", seats: 2 });
  assert.deepEqual(start, before);
});

test("T2 boundary: S202, 4 (the largest allowed) is reserved, 2 left", () => {
  const a = reserve(createInitialState(), "S202", "4");
  assert.equal(a.result.status, "reserved");
  assert.equal(a.result.code, "reserved");
  assert.equal(a.result.message, "Reserved: S202, 4 seat(s). Seats left: 2.");
  assert.equal(a.result.seatsLeft, 2);
});

test("T3 boundary: S203, 5 (one past the largest) is invalid_seats, 6 left", () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "S203", "5"), "invalid_seats", "Choose 1 to 4 seats.", 6);
});

test("T4 boundary: S204, 0 (one below the smallest) is invalid_seats, 6 left", () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "S204", "0"), "invalid_seats", "Choose 1 to 4 seats.", 6);
});

test("T5 invalid: empty ID, 2 is invalid_id, 6 left", () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "", "2"), "invalid_id", "Enter a student ID like S123.", 6);
});

test('T6 invalid: S205, "two" is invalid_seats, 6 left', () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "S205", "two"), "invalid_seats", "Choose 1 to 4 seats.", 6);
});

test("T7 repeated: S206, 1 twice - 1st reserved (5 left), 2nd duplicate (5 left)", () => {
  const first = reserve(createInitialState(), "S206", "1");
  assert.equal(first.result.status, "reserved");
  assert.equal(first.result.code, "reserved");
  assert.equal(first.result.seatsLeft, 5);

  const second = reserve(first.state, "S206", "1");
  assertRejected(first.state, second, "duplicate", "S206 already has a reservation. Nothing was reserved.", 5);
});

test("T8 error: S207, 4 then S208, 4 - 2nd not_enough, 2 left", () => {
  const first = reserve(createInitialState(), "S207", "4");
  assert.equal(first.result.status, "reserved");
  assert.equal(first.result.seatsLeft, 2);

  const second = reserve(first.state, "S208", "4");
  assertRejected(first.state, second, "not_enough", "Not enough seats: only 2 left. Nothing was reserved.", 2);
});

test("T9 boundary: S207, 4 then S209, 2 (exactly the seats left) - 2nd reserved, 0 left", () => {
  const first = reserve(createInitialState(), "S207", "4");
  assert.equal(first.result.status, "reserved");
  assert.equal(first.result.seatsLeft, 2);

  const second = reserve(first.state, "S209", "2");
  assert.equal(second.result.status, "reserved");
  assert.equal(second.result.code, "reserved");
  assert.equal(second.result.message, "Reserved: S209, 2 seat(s). Seats left: 0.");
  assert.equal(second.result.seatsLeft, 0);
});

test("T10 error: S101, 1 (in the fixed data) is duplicate, 6 left", () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "S101", "1"), "duplicate", "S101 already has a reservation. Nothing was reserved.", 6);
});

// Finding 1 of the review (report.md 6.2): when two rules apply at once, the first one in the
// contract's order must win (invalid_id -> invalid_seats -> duplicate -> not_enough).
test("F1 rule order: empty ID and 9 seats is invalid_id, not invalid_seats", () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "", "9"), "invalid_id", "Enter a student ID like S123.", 6);
});

test("F1 rule order: S101 (already reserved) and 5 seats is invalid_seats, not duplicate", () => {
  const start = createInitialState();
  assertRejected(start, reserve(start, "S101", "5"), "invalid_seats", "Choose 1 to 4 seats.", 6);
});

test("F1 rule order: S101 asking 4 seats when 2 are left is duplicate, not not_enough", () => {
  const first = reserve(createInitialState(), "S207", "4");
  assertRejected(first.state, reserve(first.state, "S101", "4"), "duplicate", "S101 already has a reservation. Nothing was reserved.", 2);
});
