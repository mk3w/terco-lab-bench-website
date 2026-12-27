# Website of Terco Lab Bench

Plain HTML, CSS and JavaScript, with no build step. Open it through a local server: `python3 -m http.server`.

## When a new installer comes out
1. Attach it to a new release in `terco-lab-bench-updates`, always under the name `Terco-Lab-Bench-Setup.exe`.
2. Change the version, size and SHA-256 in `release.js`. The download link itself stays the same. `ready:false` hides the link while no installer is there.

## Files
- `index.html`: all text of the page
- `style.css`: the look
- `bench.js`: the working bench at the top. Its readings were computed by the app's own solver.
- `data.js`: the 41 units and 49 experiments, taken from the app
- `main.js`: equipment, experiments, videos and the cables down the page

Keep red, yellow and blue for cables. Values that are estimates stay marked as estimates.
An independent project, not affiliated with Terco AB or Powertek.
