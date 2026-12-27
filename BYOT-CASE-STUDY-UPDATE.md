# BYOT Journal case study — December 2026 refresh

This is an incremental update for the existing Vite + React portfolio. It replaces only the BYOT case study component and its stylesheet and merges four images into the existing `public/byot/` directory.

## Install

1. Check your working tree and commit or back up any local edits to the BYOT case study.
2. Extract the ZIP **into the portfolio project root** (the folder containing package.json), preserving the directory structure. For example, if the ZIP is in Downloads:
   ```sh
   unzip -o ~/Downloads/byot-case-study-redesign.zip
   ```
   Do not delete or replace the entire existing `public/byot/` directory — historical screenshots already in the project are still used.
3. Run:
   ```sh
   npm run build
   npm run dev
   ```
4. Visit `/work/byot` and confirm the live product link, screenshots, interactive examples, responsive layout and back-to-work links. Review the case study's first-person copy for accuracy.
5. When satisfied, commit the two changed source files and four provided images. Deploy using your existing portfolio workflow.

No new dependencies are needed. No changes to App.tsx, your navigation, other case studies or global CSS are included.

The interactive recording experience and new journal/entry reflection previews are intentionally simulated using fictional data. They do not access a microphone, contact AI services, or save any entries. The three latest signed-in screenshots containing personal journal entries are not included. The original redacted research images remain in use.

Tested in the existing portfolio baseline: TypeScript + Vite production build, browser layout at 1440px, 390px and 320px, simulated recording and follow-up, reflection expansion, journal search and image lightbox. This is a local update, not a deployment.
