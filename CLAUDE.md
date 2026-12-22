# Joyoga

Personal site for Joyanna, a yoga instructor in Knoxville, TN. Next.js (App Router) +
Tailwind + daisyUI. Deployed on Netlify.

## Most common task: updating the class schedule

Joyanna frequently picks up and drops yoga classes, so the home page schedule needs
regular updates. **All schedule data lives at the top of `src/app/page.js`** in three
plain objects — edit the data, not the markup below it:

- `locations` — map of location name → booking/website URL. Add a new studio here first.
- `classTypes` — reusable class definitions (`icon`, `name`, `heat`, `description`).
  Keys: `hotVinyasa`, `hotPower`, `vinyasa`, `climbers`, `yin`. Heat convention: hot
  classes run **90°**; only **Power** or **Pilates** classes run **100°** when heated.
- `schedule` — array of `{ day, classes: [{ time, location, type }] }`. `location` must
  match a key in `locations`; `type` must match a key in `classTypes`.

### To change the schedule

1. Edit the `schedule` array for day/time/location changes.
2. **New studio?** Add its name + URL to `locations` first, then reference it.
3. **New class type?** Add an entry to `classTypes` (name, heat/temp, one-line
   description), then reference its key.
4. Days can hold multiple classes (see Saturday). Omit a day entirely to remove it.

The markup below the data (the `.map()` in `Home()`) renders everything automatically —
you shouldn't need to touch it for routine schedule updates.

## Weekly sections (reset these each week)

Two sections just below the main schedule hold time-sensitive weekly content, also driven
by data objects in `src/app/page.js`:

- `subs` — "This Week's Subs": one-off classes Joyanna is covering. Each entry is
  `{ date, time, location, type }` (note: `date` is a specific display string like
  `"Wednesday, Dec 23"`, not a recurring day). Reuses `locations` and `classTypes`. The
  section auto-hides when the array is empty, so clear it out when the week ends.
- `peakPostures` — "This Week's Peak Postures": `{ intro, reelUrl, postures }`. Each
  posture renders as a card linking to `reelUrl` (one shared Instagram reel). Swap the
  posture names + reel URL weekly. Auto-hides when `postures` is empty.

## Deploy flow (auto-deploy via Netlify)

Netlify is connected to this repo's GitHub via its dashboard git integration (there is no
`netlify.toml`; build settings live in the Netlify UI). The pipeline:

1. Make schedule/content changes on a branch.
2. Open a PR → Netlify builds a **deploy preview** for that PR.
3. Merge to `main` → Netlify auto-builds and **deploys to production**.

So: edit → commit → PR → merge to `main`, and the live site updates on its own. No manual
deploy step needed.

## Dev

- `npm run dev` — local dev server
- `npm run build` — production build
- `npm run lint` — lint

## Other page content

`src/app/page.js` also contains the bio, Instagram/Spotify links, and a "Methodologies"
section. There's a commented-out one-off event section (Pour Taproom class) kept as a
template for promoting special classes, plus a `/signup` flow (`src/app/signup/` +
`src/app/api/signup/route.js`, using Resend for email).
