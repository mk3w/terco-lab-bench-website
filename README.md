# Website of Terco Lab Bench

Plain HTML, CSS and JavaScript, with no build step. Open it through a local server: `python3 -m http.server`.

## When a new installer comes out
1. Attach it to a new release in `terco-lab-bench-updates`, always under the name `Terco-Lab-Bench-Setup.exe`.
2. Change the version, size and SHA-256 in `release.js`. The download link itself stays the same. `ready:false` hides the link while no installer is there.

## Before every commit
Run `./stamp.sh`. Without it, visitors may keep seeing the old style or scripts from their browser.

## Files
- `index.html`: the page. Five calm screens: start, bench, equipment, class code, download.
- `lab.html` and `lab.js`: the second page with all units and experiments, filled from `data.js`
- `style.css`: the look of both pages
- `bench.js`: the working bench. Its readings were computed by the app's own solver.
- `main.js`: the download links, and pausing what is off the screen

## Keep it calm
The owner found the first version crowded, long and full of the same animation. So: little text, a lot of space, nothing that animates because of scrolling, and details only on the second page.

Keep red, yellow and blue for cables. Values that are estimates stay marked as estimates.
An independent project, not affiliated with Terco AB or Powertek.
