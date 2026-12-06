// User-facing output: reads the form, calls the core logic, shows the result.
// All text is written with textContent only (no HTML is ever parsed from input).

import { EVENT_NAME, CAPACITY, createInitialState, reserve, seatsLeft } from "./reservations.js";

let state = createInitialState();

const form = document.getElementById("reserve-form");
const idInput = document.getElementById("student-id");
const seatsInput = document.getElementById("seats");
const resetButton = document.getElementById("reset-button");
const out = {
  status: document.getElementById("out-status"),
  code: document.getElementById("out-code"),
  message: document.getElementById("out-message"),
  seatsLeft: document.getElementById("seats-left"),
  list: document.getElementById("reservation-list"),
};

function renderState() {
  out.seatsLeft.textContent = String(seatsLeft(state));
  out.list.replaceChildren(
    ...state.reservations.map((r) => {
      const li = document.createElement("li");
      li.textContent = `${r.studentId}: ${r.seats} seat(s)`;
      return li;
    }),
  );
}

function renderResult(result) {
  out.status.textContent = result ? result.status : "-";
  out.code.textContent = result ? result.code : "-";
  out.message.textContent = result ? result.message : "-";
  out.status.dataset.status = result ? result.status : "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answer = reserve(state, idInput.value, seatsInput.value);
  state = answer.state;
  renderResult(answer.result);
  renderState();
});

resetButton.addEventListener("click", () => {
  state = createInitialState();
  form.reset();
  renderResult(null);
  renderState();
  idInput.focus();
});

document.getElementById("event-name").textContent = EVENT_NAME;
document.getElementById("capacity").textContent = String(CAPACITY);
renderResult(null);
renderState();
