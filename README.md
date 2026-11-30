# sheet-howtobeahero

An unofficial, fan-made [How to be a Hero](https://howtobeahero.de) character sheet module for
[fumblevtt](https://github.com/johannes-z/excali-vtt). Not affiliated with the How to be a Hero team.
See `NOTICE.md`.

## Develop

```sh
bun install
# link the SDK from a local fumblevtt checkout:
(cd ../fumblevtt/packages/sdk && bun link)
bun link @fumblevtt/sdk
bun run dev        # rebuilds dist/ on save
```

In a fumblevtt room (development mode, administrators), link this folder with the local folder
link instead of a GitHub link. Changes show up on reload.

`bun run build`, `bun run typecheck` and `bun test` check everything.

## Install in fumblevtt

Paste this repository's GitHub link into the room's Modules tab. The built files in `dist/` are
committed, so run `bun run build` and commit `dist/` before releasing.

## Using the sheet

- Enter a skill's name and the points you spend on it. Its value is the points plus the group's
  talent (Begabung): a tenth of all points in the group. The footer counts down the 400 points of a
  new character; a value above 100 is drawn dashed in red.
- Click a value to roll 1d100 against it. The first tenth of the value is a critical success, the
  last tenth of the rest a critical failure; 1 and 100 always are. The talent medal rolls the talent
  itself, for unlearned actions.
- Each group has a tenth of its talent as Geistesblitzpunkte (the bolts). After a plain failure its
  chat message offers a Geistesblitz to whoever rolled: it spends a bolt of that group and rolls again, once. Click a bolt to
  spend or return it by hand; _Neues Abenteuer_ refreshes them all.
- Life points start at 100; below 10 the hero is unconscious, at 0 dead.
