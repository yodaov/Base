# Youth Roster Lab

A static browser app for building youth football databases, generating academy rosters, aging players, moving prospects between clubs, and simulating U23/U19 leagues.

## Run

Open `index.html` in a browser, or publish the folder with GitHub Pages.

No build step is required. The app loads `data/seed-data.js` so it also works from a local `file://` open. The JSON files in `data/` mirror the seed data for editing, import pipelines, or future conversion to fetched data.

## Files

- `index.html` - app shell and screens.
- `css/styles.css` - responsive UI styling.
- `js/app.js` - roster generation, progression, transfers, simulation, translation, import/export.
- `data/seed-data.js` - local runtime seed database.
- `data/teams.json` - editable team/league seed mirror.
- `data/names.json` - editable nationality name pools.
- `data/knownPlayers.json` - known-youth-player scaffold.

## Data Notes

The app ships with a broad top-8 UEFA association club pool and generated player/name systems. `knownPlayers.json` is intentionally structured as a scaffold: add verified academy players there when you want the "Known data + generated missing players" mode to preserve real prospects and fill the rest automatically.

The default team pool uses public 2026-27 league pages and UEFA coefficient context as seed references, then keeps all ratings editable in the UI. Transfermarkt is listed as the practical reference to maintain youth/development ratings and verified academy player entries over time.

## Save Files

Use `Export` to download the full app state as JSON. Use `Import` from the start screen or top bar to reopen that save later. The browser also keeps a local autosave, but exported JSON is the portable save.
