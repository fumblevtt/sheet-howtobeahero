# How to be a Hero sheet for FumbleVTT

> [!NOTE]
> This project was developed with AI coding assistants under human direction. Every change was
> reviewed and tested by the maintainer before release. It still comes without warranty; see
> [License](#license).

A [How to be a Hero](https://howtobeahero.de) character sheet for
[FumbleVTT](https://github.com/fumblevtt/fumble), the self-hosted virtual tabletop. It works
out talents and skill values for you and rolls skills from the sheet into the room's chat, with
critical results and Geistesblitze.

> [!NOTE]
> This is an unofficial, noncommercial fan creation. It is not published, approved or endorsed by
> the How to be a Hero team. See [Legal](#legal).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.webp">
  <img src="docs/preview-light.webp" alt="The How to be a Hero character sheet in FumbleVTT">
</picture>

## Features

- Character details, the three skill groups (Handeln, Wissen, Soziales), inventory, life points and
  notes.
- Talents (Begabung) and skill values are calculated from the points you spend. The sheet counts
  down the 400 points of a new character.
- Roll 1d100 against any value. The chat marks critical successes and critical failures.
- Geistesblitzpunkte per group, with a reroll offered in the chat after a failure.
- German and English.

## Installation

1. In your FumbleVTT room, open **Room management → Modules** (gamemasters and assistants).
2. Paste the link to this repository: `https://github.com/fumblevtt/sheet-howtobeahero`
3. Turn the module on. Players can now create How to be a Hero characters.

To update, click _Update_ next to the module. Characters are kept when you remove the module and
open again once you reinstall it.

## Using the sheet

- **Skills:** enter a skill's name and the points you spend on it. Its value is the points plus the
  group's talent (Begabung): a tenth of all points in the group. The footer counts down the 400
  points of a new character; a value above 100 is drawn dashed in red.
- **Rolling:** click a value to roll 1d100 against it. The first tenth of the value is a critical
  success, the last tenth of the rest a critical failure; 1 and 100 always are. The talent medal
  rolls the talent itself, for unlearned actions.
- **Geistesblitzpunkte:** each group has a tenth of its talent as Geistesblitzpunkte (the bolts).
  After a plain failure, the chat message offers a Geistesblitz to whoever rolled: it spends a bolt
  of that group and rolls again, once. Click a bolt to spend or return it by hand; _Neues Abenteuer_
  refreshes them all.
- **Life points** start at 100. Below 10 the hero is unconscious, at 0 dead.

## Legal

How to be a Hero © the How to be a Hero team, <https://howtobeahero.de>. Its rules are published
under CC BY-NC-SA 4.0. This module records the values the rules define. It does not reproduce the
rules' text, art or logo, nor the layout of the official character sheet. Do not sell it or use it
in commercial products.

The MIT license covers this module's source code only. It does not cover the How to be a Hero name
or rules, nor the bundled fonts. [NOTICE.md](NOTICE.md) lists them with their licenses.

## Development

Requires [Bun](https://bun.sh) and a local checkout of FumbleVTT for the SDK.

```sh
bun install
(cd ../fumble/packages/sdk && bun link)
bun link @fumblevtt/sdk
bun run dev        # rebuilds dist/ on save
```

When FumbleVTT runs in development mode, administrators can link this folder in **Room management →
Modules** instead of a GitHub link. Changes show up on reload.

`bun run build`, `bun run typecheck` and `bun test` check everything. The built files in `dist/`
are committed, because FumbleVTT installs the module straight from GitHub: run `bun run build` and
commit `dist/` before releasing. See the [module SDK](https://github.com/fumblevtt/fumble/blob/main/packages/sdk/README.md)
for how modules work.

## License

[MIT](LICENSE), for the source code. See [Legal](#legal).
