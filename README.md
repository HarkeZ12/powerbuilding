# My Powerbuilding

A workout tracker for my own powerbuilding program: a Legs, Push, Pull, Rest
split that runs in rounds of strength and hypertrophy weeks, starting and ending
with a deload. It is one HTML file with no backend, and it works offline once
installed on the phone.

**Open it:** https://powerbuilding-zeta.vercel.app

<p>
  <img src="docs/screenshot-home.png" alt="Home screen with the next workout" width="300">
  <img src="docs/screenshot-workout.png" alt="Workout screen with plate loader and warm-up sets" width="300">
</p>

## What it does

- Works out the weight for each main lift from your squat, bench and deadlift
  maxes and the current round (deload, strength, hypertrophy, peak).
- Shows which plates to load on each side and suggests warm-up sets.
- Logs every set, with a workout stopwatch and a rest timer that starts after
  each set.
- Keeps a history of finished workouts and how your lifts progress.
- Rounds weights to the plates you have (2.5 kg or 1.25 kg steps, set per
  exercise).

Everything is saved in the browser's local storage. To move to another phone,
download a JSON backup or copy a transfer code from the settings.

## Run it locally

Open `index.html` in a browser. On a phone, open the link above and use
**Add to Home Screen** to install it.

## License

MIT, see [LICENSE](LICENSE).
