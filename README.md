# UZAIR QUEST — The Developer's Realm

A playable, original isometric 2.5D portfolio for Muhammad Uzair, built in Three.js, vanilla JavaScript and Vite. It includes the six GDD landmarks, visitor discovery, an accessible map, touch controls, quality preferences, and a separate HTML Quick Portfolio that needs no WebGL.

## Start locally

1. Install Node.js 22 LTS (22.12 or newer) from https://nodejs.org/ if you do not have it.
2. Extract the ZIP. Open the extracted project folder (the folder containing package.json) in VS Code.
3. Open **Terminal → New Terminal** and run:
   ```sh
   npm ci
   npm run dev
   ```
4. Open the localhost URL printed in the terminal (normally http://localhost:5173).
5. Press **Explore World** or **Quick Portfolio**. Stop the server with Ctrl+C.
6. Run `npm test` to check movement bounds, interaction distance, discovery and storage fallback. Run `npm run build` and `npm run preview` to check production output.

### Controls

WASD / arrows move relative to the camera; E enters a nearby landmark; M opens the map; Home returns to the plaza; Escape closes a dialog or exits to the menu. Touch: use the directional pad and Interact button. You can open every landmark directly from the map or Quick Portfolio without walking. Settings includes quality and discovery reset.

## Publish on GitHub Pages (separate repository)

1. Log in to GitHub and create the **public** repository `Muhammad-Uzair-888.github.io`. Do NOT use your existing profile README repository.
2. If the repo is new, leave it empty (no initial README/license). In VS Code terminal, in the extracted folder:
   ```sh
   git init
   git add .
   git commit -m "Launch UZAIR QUEST portfolio"
   git branch -M main
   git remote add origin https://github.com/Muhammad-Uzair-888/Muhammad-Uzair-888.github.io.git
   git push -u origin main
   ```
   If Git prompts for credentials, use your normal GitHub authentication; alternatively use GitHub Desktop to publish the repository. If the repo already has commits, clone it first and copy this project into it instead of force pushing.
3. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Repo **Actions → Deploy UZAIR QUEST to GitHub Pages → Run workflow** (main). The workflow is already in .github/workflows/deploy.yml and runs tests/build, uploads dist and deploys.
5. After the workflow succeeds, test https://muhammad-uzair-888.github.io/ on both desktop and phone. Test #projects, #research and #contact directly. Only after the URL works, edit the README in your existing `Muhammad-Uzair-888/Muhammad-Uzair-888` profile repository. Replace the Start Adventure anchor:
   ```html
   <a href="#mission-log">
   ```
   with:
   ```html
   <a href="https://muhammad-uzair-888.github.io/">
   ```
   Keep the existing image and all other README content.

The Vite base is / for the user site. A project site under a different repository name needs the appropriate base instead.

## Edit your content

- `src/data/portfolio.js`: real project descriptions, links, skill statuses, milestones, research goals, author info.
- `src/data/world.js`: canonical map coordinates, doorway range, building labels.
- `src/engine/`: Three.js scene, sprite, camera, collision, input and game lifecycle.
- `src/ui/`: shared content panels, menu, quick view, map and HUD.
- `src/styles/`: visual design and responsive breakpoints.
- `public/assets/`: original mission art and sprite. The existing art is illustrative, not game screenshots. Replace with your actual screenshots when available.

CV and published email are intentionally absent because they were not provided. Add them only when ready to publish. The 300 developer XP is separate from local visitor discoveries. No audio, analytics, backend or login. Optional interiors, pathfinding, extra quests and automated XP were stretch goals, not v1 requirements.

See DESIGN.md for the original design specification and UZAIR_QUEST_World_Map.png for the top-down plan.
