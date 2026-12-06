// Core logic: the state of the event and the decision for one request.
// Pure functions: they never change their input; an accepted request returns a new state.

import { parseStudentId, parseSeats } from "./validation.js";

export const EVENT_NAME = "Robotics Club Demo Day";
export const CAPACITY = 20;

// Fictional fixed data: 14 seats taken, 6 left.
const INITIAL_RESERVATIONS = [
  { studentId: "S101", seats: 4 },
  { studentId: "S102", seats: 3 },
  { studentId: "S103", seats: 4 },
  { studentId: "S104", seats: 3 },
];

function freezeState(capacity, reservations) {
  return Object.freeze({
    capacity,
    reservations: Object.freeze(reservations.map((r) => Object.freeze({ ...r }))),
  });
}

// A fresh state from the fixed data (used at start and by the Reset button).
export function createInitialState() {
  return freezeState(CAPACITY, INITIAL_RESERVATIONS);
}

export function seatsLeft(state) {
  const taken = state.reservations.reduce((sum, r) => sum + r.seats, 0);
  return state.capacity - taken;
}

function rejected(state, code, message) {
  return {
    state,
    result: { status: "rejected", code, message, seatsLeft: seatsLeft(state) },
  };
}

// Decides one request. Rules in order, the first that applies wins:
// invalid_id -> invalid_seats -> duplicate -> not_enough -> reserved.
// Returns { state, result }. On a rejection `state` is the same, unchanged object.
export function reserve(state, rawStudentId, rawSeats) {
  const studentId = parseStudentId(rawStudentId);
  if (studentId === null) {
    return rejected(state, "invalid_id", "Enter a student ID like S123.");
  }

  const seats = parseSeats(rawSeats);
  if (seats === null) {
    return rejected(state, "invalid_seats", "Choose 1 to 4 seats.");
  }

  if (state.reservations.some((r) => r.studentId === studentId)) {
    return rejected(state, "duplicate", `${studentId} already has a reservation. Nothing was reserved.`);
  }

  const left = seatsLeft(state);
  if (seats > left) {
    return rejected(state, "not_enough", `Not enough seats: only ${left} left. Nothing was reserved.`);
  }

  const next = freezeState(state.capacity, [...state.reservations, { studentId, seats }]);
  const leftAfter = seatsLeft(next);
  return {
    state: next,
    result: {
      status: "reserved",
      code: "reserved",
      message: `Reserved: ${studentId}, ${seats} seat(s). Seats left: ${leftAfter}.`,
      seatsLeft: leftAfter,
    },
  };
}
