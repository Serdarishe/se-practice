# Campus Event Seats

A student reserves 1-4 seats for the fictional event "Robotics Club Demo Day" (capacity 20,
6 seats left at the start). Plain JavaScript (ES modules) and one HTML page. No framework and no
dependencies: nothing to install. Needs Node (tested with v22) for the tests and Python 3 for the page.

## Files

- `src/validation.js` - input validation (student ID, seats)
- `src/reservations.js` - core logic: the fixed data, the state and the decision (`reserve`)
- `src/ui.js` and `index.html` - user-facing output: the form, status, code, message, seats left, the list
- `test/reservations.test.js` - test cases T1-T10 from `report.md` section 5

## Run

All commands are run from the `code/` folder.

```bash
# run the tests (T1-T10)
node --test

# start the page (Linux / macOS)
python -m http.server 8000

# start the page (Windows)
py -m http.server 8000
```

Then open http://localhost:8000/ in a browser. The page must be served over HTTP (opening
`index.html` as a file does not load ES modules). Press **Reset** to go back to the fixed data
(6 seats left) before each test case.
