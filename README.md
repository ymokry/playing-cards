# Playing Cards

This project generates a full deck of playing card SVG files. The deck contains 52 playing cards, a back card, and a cut card. Card assets live in `src/assets`. Layout and rendering code live in `src/features`.

## Requirements

- Bun 1.5.0 or later
- Git

## Build

Install dependencies and build the deck:

```sh
bun install --frozen-lockfile
bun run build
```

The build runs `src/index.ts` and then `svgo dist`. It removes the old `dist` directory before it writes new files.

## Output

The build writes 54 SVG files to `dist/`:

- `back.svg`
- `cut.svg`
- `<SUIT>_<RANK>.svg`

`SUIT` is one of `C`, `D`, `H`, or `S`. `RANK` is one of `2` to `10`, `A`, `J`, `Q`, or `K`. Example: `S_A.svg` is the ace of spades.

## Checks

Run these commands before a commit:

```sh
bun run lint
bun run format
bun run typecheck
bun run test
```

Husky runs typecheck for the whole project, also runs lint and format on staged files at commit time. Commitlint enforces Conventional Commits.

## Publishing

On a push to `main`, `.github/workflows/build.yaml` runs all checks and builds the deck. The workflow uploads `dist` as an artifact and then force-pushes it to the `dist` branch as one new commit. The `dist` branch contains files only. Do not edit the `dist` branch by hand.

Use these URLs to get the files:

```text
https://raw.githubusercontent.com/ymokry/playing-cards/dist/back.svg
https://raw.githubusercontent.com/ymokry/playing-cards/dist/S_A.svg
```
