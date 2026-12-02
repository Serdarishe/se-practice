import { checkBooking, canBook, availabilityReason } from './booking.js';
import { explainAvailability, mockAdapter, failingAdapter, DEFAULT_TIMEOUT_MS } from './explain.js';
import explainPanelHtml from './explain-panel.html?raw';

const rooms = [
  { id: "A101", name: "A101 - Lecture Hall", blocked: false, bookings: [{ start: 600, end: 660 }] },
  { id: "B204", name: "B204 - Seminar Room", blocked: false, bookings: [{ start: 540, end: 600 }, { start: 780, end: 840 }] },
  { id: "C310", name: "C310 - Computer Lab", blocked: true, bookings: [] }
];

const roomSelect = document.getElementById("room");
rooms.forEach(r => {
  const o = document.createElement("option");
  o.value = r.id; o.textContent = r.name;
  roomSelect.appendChild(o);
});

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}
function toHHMM(min) {
  return String(Math.floor(min / 60)).padStart(2, "0") + ":" + String(min % 60).padStart(2, "0");
}

function showRoom() {
  const room = rooms.find(r => r.id === roomSelect.value);
  document.getElementById("blocked").checked = room.blocked;
  const list = room.bookings.map(b => "<li>" + toHHMM(b.start) + " - " + toHHMM(b.end) + "</li>").join("");
  document.getElementById("roomInfo").innerHTML =
    (room.blocked ? '<span class="tag">Blocked</span>' : "") +
    "<div><b>Existing bookings:</b>" + (list ? "<ul>" + list + "</ul>" : " none") + "</div>";
}

// The rules live only in booking.js. This only turns the rule that checkBooking reports
// into the message to show (same texts as in Week 06).
function reasonFor(check, start, end, current) {
  switch (check.rule) {
    case "interval": return "The end time must be later than the start time (AC1).";
    case "past":     return "The start time must be after the current time " + toHHMM(current) + " (AC1).";
    case "duration": return "The booking is " + (end - start) + " minutes; the limit is 120 minutes (AC2).";
    case "blocked":  return "This room is blocked (AC3).";
    case "overlap":  return "Overlaps the existing booking " + toHHMM(check.booking.start) + " - " + toHHMM(check.booking.end) + " (AC4).";
    default:         return "Unavailable.";
  }
}

// Runs the deterministic check on the form and shows the status line.
// Returns the decision for the explanation, or null when no decision was made (an empty field).
function runCheck() {
  hideExplanation();
  const room = rooms.find(r => r.id === roomSelect.value);
  // AC6: an empty time field gets its own message instead of a misleading AC1 reason.
  const empty = [["now", "current time"], ["start", "start time"], ["end", "end time"]]
    .filter(([id]) => !document.getElementById(id).value).map(([, label]) => label);
  if (empty.length) {
    document.getElementById("result").innerHTML =
      '<div class="result no" role="alert">Please fill in the ' + empty.join(" and the ") + '.' +
      '<div class="reason">No decision was made - a time field is empty.</div></div>';
    return null;
  }
  const startText = document.getElementById("start").value;
  const endText = document.getElementById("end").value;
  const start = toMinutes(startText);
  const end = toMinutes(endText);
  const current = toMinutes(document.getElementById("now").value);
  const request = { start, end, now: current, blocked: room.blocked, bookings: room.bookings };
  const check = checkBooking(request);
  const ok = check.ok;
  const reason = ok ? "No conflicts. Nothing has been saved - this only checks availability."
                    : reasonFor(check, start, end, current);
  document.getElementById("result").innerHTML =
    '<div class="result ' + (ok ? "ok" : "no") + '" role="status">' + (ok ? "Available" : "Unavailable") +
    '<div class="reason">' + reason + "</div></div>";
  // The decision and its reason both come from booking.js; the explanation can only describe them.
  return { roomLabel: room.name, start: startText, end: endText,
           isAvailable: canBook(request), reasonCode: availabilityReason(request) };
}

document.getElementById("check").addEventListener("click", runCheck);

// ---- Explain availability (optional). The panel markup lives in explain-panel.html.
const explainBox = document.getElementById("explain");
explainBox.innerHTML = explainPanelHtml; // our own static template, no user data in it
const explainBtn = document.getElementById("explainBtn");
let explainRun = 0; // only the latest click may fill the panel

function hideExplanation() {
  explainRun++;
  explainBox.hidden = true;
  explainBtn.disabled = false;
  explainBtn.textContent = "Explain availability";
}

function showExplanation(kind, text, note) {
  explainBox.querySelectorAll("[data-show]").forEach(el => { el.hidden = el.dataset.show !== kind; });
  // textContent, never innerHTML: the explanation and the room label are untrusted text.
  explainBox.querySelector('[data-slot="text"]').textContent = text;
  explainBox.querySelector('[data-slot="note"]').textContent = note;
  explainBox.hidden = false;
}

const FALLBACK_NOTES = {
  no_adapter: "No explanation service is set up, so a fixed text is shown.",
  timeout: "The explanation service did not answer in time, so a fixed text is shown.",
  adapter_error: "The explanation service failed (simulated API failure?), so a fixed text is shown.",
  invalid_output: "The generated text failed the safety check, so a fixed text is shown.",
};

explainBtn.addEventListener("click", async () => {
  const decision = runCheck(); // re-check first, so the explanation always matches the status shown
  if (!decision) return;
  const run = explainRun;
  explainBtn.disabled = true;
  explainBtn.textContent = "Explaining...";
  const adapter = document.getElementById("simulateFailure").checked ? failingAdapter : mockAdapter;
  const result = await explainAvailability(decision, adapter, DEFAULT_TIMEOUT_MS);
  if (run !== explainRun) return; // the form was checked again meanwhile; drop this old answer
  explainBtn.disabled = false;
  explainBtn.textContent = "Explain availability";
  if (!result.ok) showExplanation("rejected", "", "The request could not be explained: " + result.error);
  else if (result.source === "adapter") showExplanation("adapter", result.explanation, "");
  else showExplanation("fallback", result.explanation, FALLBACK_NOTES[result.fallbackReason]);
});

roomSelect.addEventListener("change", showRoom);
document.getElementById("blocked").addEventListener("change", e => {
  rooms.find(r => r.id === roomSelect.value).blocked = e.target.checked;
  showRoom();
});
showRoom();
