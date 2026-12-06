// Week 12 - the UI display only. No booking rules here: the decision comes from availability.js,
// which uses validation.js (rule 1) and booking.js (rules 2-6). Everything is shown with textContent.
import { checkAvailability, ROOM_NAME, FIXED_BOOKINGS } from './availability.js';
import { formatTime } from './validation.js';

const $ = id => document.getElementById(id);

// Shows the room and its bookings, read from the fixed data each time (SC5: they never change).
function showRoom() {
  $('roomName').textContent = ROOM_NAME + ' (fictional)';
  $('blockedTag').hidden = !$('blocked').checked;
  $('bookingList').replaceChildren(...FIXED_BOOKINGS.map(b => {
    const li = document.createElement('li');
    li.textContent = b.id + ': ' + b.start + '-' + b.end;
    return li;
  }));
}

function showResult({ isAvailable, reasonCode, message }) {
  $('result').className = 'result ' + (isAvailable ? 'ok' : 'no');
  $('status').textContent = isAvailable ? 'Available' : 'Unavailable';
  $('message').textContent = message;
  $('isAvailable').textContent = String(isAvailable);
  $('reasonCode').textContent = reasonCode;
  $('messageField').textContent = message;
  $('result').hidden = false;
}

$('form').addEventListener('submit', event => {
  event.preventDefault(); // novalidate: 0 or 121 must reach the contract's own messages (SC6)
  showResult(checkAvailability({
    start: $('start').value,
    durationMinutes: $('duration').value,
    roomBlocked: $('blocked').checked ? 'yes' : 'no',
    now: $('now').value,
    bookings: FIXED_BOOKINGS,
  }));
  showRoom();
});

$('blocked').addEventListener('change', showRoom);

// R1: start "Current time" from the real clock (local time). Only the page reads the clock;
// the rules still get "now" as an input, and the user can still change the field.
function clockTime(date) { return formatTime(date.getHours() * 60 + date.getMinutes()); }
$('now').value = clockTime(new Date());
showRoom();
