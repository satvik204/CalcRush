# CalcRush — JEE Calculation Arena

24 original calculation categories, solo practice, private room multiplayer, live standings and local performance statistics.

## Publish

**GitHub Pages (solo only):** Settings → Pages → Deploy from a branch → main → /(root) → Save.

**Full online multiplayer:** Deploy this repository as a Render Node web service. The included render.yaml configures a free web service with build command `npm install` and start command `npm start`. Open the service's assigned HTTPS URL for both solo and multiplayer. Share only the room code with friends. Free hosting may sleep or restart, and rooms are stored temporarily in memory. Use a nickname instead of personal information.

## Local development

Run `npm start` with Node.js 22 or newer and open http://localhost:8080.

## Game design
- Speed Blitz: 30 seconds to five minutes.
- Accuracy Run: 10, 20, 30, or 50 questions.
- Survival: three lives; mistakes and skips cost one life.
- Multiplayer uses identical seeded question sequences, a shared timer (five-minute cap for fixed/survival), server-side answer validation and score updates, up to 12 players, host-controlled starts, and polling for live rankings.
- Score: 100 per correct answer, plus a streak bonus of 5 per previous consecutive correct answer, capped at 50. Wrong answers/skips reset the streak. Accuracy excludes skips.
- Statistics and review are stored in local browser storage, with no account required. Room state is temporary in server memory, expires after two hours, and is lost on server restart. Use one server instance; multiple replicas would need shared storage. Only nicknames are needed; avoid real names or private information.
- Generated questions are original calculation exercises inspired by JEE, not official questions or a guarantee of exam difficulty. Difficulty changes several number ranges; not every category has separate difficulty variants. Approximation/trigonometry/scientific notation allow specified rounding tolerances; other answers accept exact numeric/fraction input. No calculator is needed.
- Session review includes answers and short calculation tips. Weakness training selects the lowest-accuracy category (slower average time breaks ties).

