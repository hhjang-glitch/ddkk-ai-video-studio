# Google Drive Handoff Guide

Target folder: `DDKK`

## What to store

- `ddkk-project-state.json`: full browser app state
- `ledger.csv`: prompt, seed, model, cost, result path
- `shotlist.csv`: episode and shot breakdown
- `assets.csv`: character, location, prop, wardrobe, audio prompt locks
- Raw generated assets:
  - `03_storyboard/*.png`
  - `04_assets/images/*.png`
  - `04_assets/video/*.mp4`
  - `04_assets/audio/*.wav`
  - `05_edit/*.drp`, `.xml`, `.srt`, `.mp4`

## Continuation rule

The Drive copy is the source of truth for production artifacts. GitHub stores the app source. If two PCs edit project state, keep the latest `updatedAt` value and archive the older JSON in `DDKK/ai-video-studio/archive/`.

## Manual upload rule

When a creator uses a web portal instead of API automation:

1. Download the result from the portal.
2. Upload it to the correct Drive project folder.
3. Register the file in the app's manual upload UI.
4. Export `ddkk-project-state.json` and `ledger.csv` again.
