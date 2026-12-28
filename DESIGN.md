# UZAIR QUEST — The Developer's Realm
## Phase 2 || Game Design Document + Technical Design Document

**Version:** 1.0 — pre-production design  
**Owner:** Muhammad Uzair | NED University, BSCS (Gaming & Animation), Class of 2028  
**Target:** User-owned GitHub Pages site, linked from the existing UZAIR QUEST profile  
**Selected design:** Hybrid fantasy + futuristic world; isometric 2.5D; light RPG plus Quick Portfolio Mode; three audiences; incremental development.

This is a design specification, not a deployed game. Coordinates, budgets and estimates are starting targets that may be tuned in testing.

## 1. Vision and pillars

A visitor opens the GitHub README, clicks Start Adventure and enters a compact night-time realm where castles, libraries, game exhibits and futuristic labs coexist. Every landmark represents real work or a learning direction.

- Portfolio first: name, work, contributions and contact reachable in seconds.
- Playful without barriers: no combat, failure states, mandatory quests or time pressure.
- Evidence-based: completed work has source/demo links; research aspirations are explicitly labeled as learning or planned. No fictitious publications or skill percentages.
- Coherent: carry forward Phase 1's avatar, pixel borders, portal and navy/teal/gold palette.
- Maintainable: both modes use one source of portfolio data.
- Lightweight: target a modest laptop; normal HTML fallback when WebGL is unavailable.

**Audience paths:** Game studios go to Museum; XR/CV employers to Skill Academy and Lab; professors to HQ and Lab. Quick mode gives all three direct access to the entire portfolio.

## 2. World map and blockout

![World map blockout](UZAIR_QUEST_World_Map.png)

The image is a top-down navigation plan; the game renders it with a fixed isometric orthographic camera. One scene, six landmarks, one central plaza and an optional campfire. No separate interiors in v1: interaction at the door opens a detailed portfolio panel.

### Coordinate system

Three.js X is horizontal, Y vertical, Z depth. Ground Y=0; north is -Z. World size 48 × 40 units (X from -24 to +24; Z from -20 to +20). Use approximately one unit per tile.

| ID | Landmark | Center (X,Z) | Footprint | Entrance (X,Z) | Interaction point (X,Z) |
|---|---|---|---|---|---|
| hq | Player Headquarters | (-15,-12) | 9×7 | (-15,-8.5) | (-15,-7.2) |
| skills | Skill Academy | (0,-12) | 9×7 | (0,-8.5) | (0,-7.2) |
| research | Research Lab | (15,-12) | 9×7 | (15,-8.5) | (15,-7.2) |
| achievements | Achievement Hall | (-15,12) | 9×7 | (-15,8.5) | (-15,7.2) |
| games | Game Museum | (0,12) | 9×7 | (0,8.5) | (0,7.2) |
| contact | Comms Tower | (15,12) | 9×7 | (15,8.5) | (15,7.2) |

- Portal Plaza at (0,0), spawn at (0,4). Portal is an animated, non-blocking decoration; Return to Plaza moves avatar to spawn.
- 3-unit-wide horizontal boulevard at Z=0 connects columns. Vertical roads at X=-15,0,15 connect entrances on each row. Every destination is accessible at launch.
- Buildings are non-walkable axis-aligned colliders; doors face central road. Perimeter trees and campfire at (8,8) are decorative or simple blockers.
- Keep roads clear, cap building heights or fade roofs if avatar is occluded. At 4 units/s, farthest landmark is roughly 6–9 seconds from spawn by road; verify during testing.

### Landmarks

| Landmark | Visual identity | Portfolio content | Interaction |
|---|---|---|---|
| Headquarters | Stone guildhouse with banner and warm lanterns | About, NED '28, specialization, career direction, CV if supplied | Guide / profile terminal |
| Skill Academy | Wooden library with runes and books | Unity/C#, Godot/GDScript applied in projects; developing Python/C++/Git/OpenGL; learning goals | Skill book & filter branches |
| Research Lab | Teal-glass observatory and hologram | XR/spatial computing, CV, Gaussian Splatting goals; healthcare interest; future real demos | Research terminal |
| Achievement Hall | Stone gallery and gold trophies | Three published games, NASA Space Apps participation, team lead, Aspire Leaders participation, Dev Weekends Fellowship selection, PUAN alumni | Inspect trophy |
| Game Museum | Arcade guild hall with game exhibits | Forgotten Temple, The Silent Exit, Last Dragon Princess; roles, code, gameplay | Select exhibit |
| Comms Tower | Futuristic antenna and cyan console | LinkedIn, GitHub, itch.io, ArtStation, Medium; email only if provided for publication | Contact terminal |

### Project exhibit content

- **The Forgotten Temple:** Unity/C#, third-person puzzle adventure; relic placement, lever puzzles, door events, guardian chase, timed escape, HUD/audio. Code: https://github.com/Muhammad-Uzair-888/Forgotten_Temple_Game ; play: https://muhammad-uzair-works.itch.io/the-forgotten-temple
- **The Silent Exit:** Unity/C#, first-person psychological horror; team lead, game design, gameplay mechanics, level design, player/enemy movement, SFX. Code: https://github.com/Muhammad-Uzair-888/The-Silent-Exit-Game ; play: https://muhammad-uzair-works.itch.io/the-silent-exit
- **Last Dragon Princess:** Godot/GDScript, retro 2D platformer, first Godot game. Code: https://github.com/Muhammad-Uzair-888/Last_Dragon_Princess ; play: https://muhammad-uzair-works.itch.io/lost-dragon-princess

Use actual project screenshots and footage when supplied. Phase 1 pixel illustrations may serve as navigation thumbnails, not as gameplay evidence.

### Visitor journey and UI/UX

1. GitHub README Start Adventure → verified live site, once deployed.
2. Landing menu displays name and professional identity, with two useful routes: Explore World (lazy-load 3D engine, show short controls, spawn) and Quick Portfolio (immediate responsive HTML, no WebGL necessary).
3. Adventure HUD: Map, Quick Portfolio, Home/return, settings/view quality, discovery tally. Contextual action only near eligible landmark.
4. E/tap or accessible landmark list opens detailed content. Pause movement when a panel is open. Escape closes it and restores focus.
5. Visitors can open external project links at any time. Direct navigation and quick mode never require completing a quest.
6. Visiting every landmark unlocks an optional Explorer visitor badge, not a developer credential.

**Quick Mode:** Normal responsive page with About, Projects, Skills, Research, Achievements, Contact. Give featured projects, contact and CV (only when supplied) immediate visibility. Stable hash routes (#projects, #research, #contact). Cards show role, evidence, technologies, Source code and Play game. Research distinguishes plans from experiments. Full keyboard and touch navigation, no 3D download required. If WebGL fails, load this mode and explain why.

## 3. Gameplay mechanics

### Core loop

Spawn → choose destination → walk (or select accessible landmark list) → approach door → prompt → open portfolio panel → mark discovered on first successful open → choose another destination / open project demo / exit.

| Input | Behavior |
|---|---|
| WASD / arrows | Camera-relative movement on XZ plane |
| E / contextual button | Enter landmark panel |
| Esc | Close panel / return to menu |
| M / Map button | Toggle map and landmark list |
| Home button | Return to spawn |
| Quick Portfolio | Switch to accessible HTML portfolio |
| Mobile D-pad/joystick | Move; tap Interact |
| Mouse/touch buttons | Navigate content and external links |

- Normalize diagonal input; start speed 4 units/s. Cap delta time at 0.05 s after resuming tab. One active panel. Pause on blur/visibility change to avoid stuck input. Avoid page scrolling only while adventure control has focus.
- Avatar: original 2D pixel sprite, four directions, idle and two walking frames per direction; tiny ground shadow. Optional 8 directions later.
- Player radius 0.35 units; circle-vs-AABB or expanded rectangle collisions, resolve X then Z for sliding. Clamp world bounds. No physics engine.
- Each doorway has 1.6-unit interaction radius. Prompt nearest eligible door. Accessible map/list can open the same panel without walking. Mouse pathfinding optional later.
- Camera: orthographic, fixed yaw 45°, elevation ~35.3° (equal X/Y/Z offset). Damped follow, resize frustum by aspect ratio, no rotation in MVP. Keep character and signs visible.
- NPC: one static guide initially; extra NPCs/dynamic pathfinding later.
- Discover landmark once by ID. HUD Discovered 0/6; 6/6 awards Explorer visitor badge. Optional localStorage versioned save; reset action; safe fallback if denied.
- Phase 1's personal adventure XP (100 XP per published game; 300 at current three games) is separate from visitor discovery progress. Never change the developer's XP based on visitor input.
- No player death, enemies, combat, required inventory, locked info or high-pressure timer.

**App state:** BOOT → MENU → QUICK or ADVENTURE. ADVENTURE → PANEL/MAP → ADVENTURE. MENU/QUICK reachable at all times. Engine failure → QUICK. Pause when overlays open; restore game focus after closure.

## 4. Visual style

Palette from Phase 1:
- Midnight background #0B1222; slate panels #152138
- Teal #7CE6BD; gold #FFD078; cyan #67BEE8; violet #A59BE8
- Ivory text #F5EDD8; muted text #9BACC8.

Create pixel-inspired terrain with 16×16 or 32×32 tiles, chunky low-poly buildings and pixel sprites. Old district: moss, wood, stone and warm lanterns. Future district: teal-glass structures, metal, observatory and crystals. Portal visually echoes README. Low-cost lighting creates 2.5D depth; texture nearest filtering keeps sprites crisp. Original assets only; no recreation of a specific game's design.

Pixel/monospace headings; legible regular sans-serif body text. Square borders, restrained glow; animation only where meaningful (portal, lantern, avatar, subtle UI). Honor reduced-motion preference. Sound optional in a later, explicitly approved pass; no autoplay music.

**Asset list:** player sprite atlas, six building meshes, six door signs, ground tiles, road, trees, lanterns, portal, crystals, campfire, icons and panel art. Reuse Phase 1 banner, mission illustrations and badges in menu/exhibits. Actual screenshots, CV and contact email requested only when needed. Start with procedural primitive geometry and PNG atlas; Blender and paid assets are not prerequisites.

## 5. Technical architecture

| Layer | Choice | Purpose |
|---|---|---|
| Rendering | Three.js, WebGLRenderer, OrthographicCamera | 2.5D scene |
| Logic | Vanilla JS ES modules | Movement, input, state, interactions |
| UI | Semantic HTML/CSS | Accessible panels, quick mode, HUD |
| Build | Vite + npm | Development and production bundling |
| Content | Static JSON or JS modules | Shared portfolio/world information |
| Save | Optional localStorage | Visitor discovery/preferences |
| Assets | PNG/WebP; GLB optional later | Textures, project visuals |
| Hosting | GitHub Pages + Actions | Static deployment |

No database, auth, server, Unity WebGL, React or heavyweight physics in MVP. Install Three.js as npm dependency and lock dependencies; select compatible Node LTS at implementation.

~~~
GitHub README -> Landing / state manager
                  |                    |
              Quick Mode          Adventure Engine
                  |           World | Input | Camera
                  |           Player | Collision | Interaction
                  |                    |
                  +---- Shared portfolio data + panel renderers
                                       |
                                Optional local save
                                       |
                             Vite dist -> GitHub Pages
~~~

App state owns mode, route, active panel. UI reads content and creates safe DOM nodes; link URLs are approved https destinations. Engine owns scene transforms only; portfolio content is not hardcoded in meshes. World entries specify coordinates, collision bounds, interaction anchor, content key and label.

### Project folder structure

~~~
Muhammad-Uzair-888.github.io/
  index.html
  package.json
  package-lock.json
  vite.config.js
  README.md
  public/assets/
    sprites/ tiles/ projects/ icons/ cv/
  src/
    main.js                 # bootstrap and state
    styles/
      main.css
      hud.css
      portfolio.css
    data/
      portfolio.js          # author, projects, skills, research
      world.js              # locations and bounds
    engine/
      Game.js               # frame loop/lifecycle
      SceneBuilder.js       # world layout and lighting
      Player.js             # control and sprite animation
      Input.js              # keyboard and touch
      CameraController.js
      Collision.js
      Interaction.js
    ui/
      Menu.js
      Hud.js
      Panels.js
      QuickPortfolio.js
      Map.js
    systems/
      Discovery.js
      Save.js
  .github/workflows/deploy.yml
~~~

### Example data contract (design schema, not implementation)

~~~json
{
  "building": {
    "id": "games",
    "label": "Game Museum",
    "position": [0, 0, 12],
    "footprint": [9, 7],
    "interaction": [0, 0, 7.2],
    "contentKey": "projects",
    "accent": "#FFD078"
  },
  "project": {
    "id": "forgotten-temple",
    "title": "The Forgotten Temple",
    "status": "published",
    "technologies": ["Unity", "C#"],
    "summary": "Third-person puzzle adventure",
    "source": "https://github.com/Muhammad-Uzair-888/Forgotten_Temple_Game",
    "demo": "https://muhammad-uzair-works.itch.io/the-forgotten-temple",
    "screenshots": []
  }
}
~~~

Initialization: renderer, scene, camera → physical environment → player → colliders → input/interactions → game loop. Each frame: read input; move when no modal; resolve collision; update sprite, proximity and camera; render. UI updates on state changes, not every frame. Resize frustum and canvas. Dispose: cancel animation frame, remove listeners, release geometry/materials/textures and renderer on mode exit; restart if returning. Handle WebGL loss by offering Quick Mode. Use requestAnimationFrame with elapsed seconds. No secrets in browser bundle.

## 6. Performance and accessibility

Targets to test, not guarantees, for a Windows laptop with ~6GB RAM:
- 30+ FPS low quality; aim 60 if hardware supports it. Quick initial compressed payload under 500 KB; game essential compressed download under 5 MB. Initial max ~100–150 draw calls and 100k visible triangles.
- Sprite atlas 512/1024px, reuse materials, batch/instance repeating props, use low-poly buildings. Pixel ratio cap 1.0 low/1.5 normal. Ambient/hemisphere and directional lighting, blob shadows, no expensive postprocessing or real-time shadows in low.
- Lazy-load screenshots and optional media; stop RAF when hidden or outside adventure. Handle storage denial. Verify renderer.info, DevTools Performance and repeated mode switching on actual hardware.
- Semantic HTML, contrast, focusable controls, aria-labelled dialog, visible focus, Escape, focus restoration, no motion reliance, reduced motion, touch controls, no keyboard traps. No audio autoplay, no mandatory gameplay, no gate to content.

## 7. Incremental development plan

Estimates assume 2 hours/day, including debugging; actual effort may differ.

| Stage | Work | Hours | Exit condition |
|---|---|---:|---|
| 2A — Vertical slice | Vite, menu/quick shell, ground + HQ, orthographic camera, player, collider, one interaction | 4–6 | Local movement and profile panel working |
| 2B — World blockout | All six landmarks, roads, bounds, shared data, panels, map | 6–8 | All six reachable, correct content accessible |
| 2C — Visual pass | Pixel sprites and geometry, portal, lighting, responsive UI | 6–8 | Cohesive world and readable UI |
| 2D — Polish & QA | Touch controls, discovery, settings, fallback, accessibility, performance | 4–6 | Acceptance tests pass |
| 2E — Release | Vite build, Pages deploy, verify URL, update README portal | 2–3 | Site live and linked |
| Total | Polished v1 | 22–31 | ~11–16 two-hour sessions |

Stretch after v1: interiors, optional treasure quests, actual XR/CV experiments, automated developer XP and contribution animation in Phase 3. No combat, multiplayer, database or massive map.

### Acceptance checklist

- Two landing choices functional; direct Quick mode accessible even without WebGL.
- Each building opens correct text and project links. All work/learning claims accurately labeled. CV hidden until provided, real gameplay art clearly distinguished from illustrations.
- Player cannot cross colliders or leave bounds; movement stable at target FPS, diagonal normalized. Camera follows and aspect scales.
- E/Tap opens one panel, Escape closes and restores focus. No movement behind modal. Mobile controls do not scroll while moving; focus and reduced motion work.
- Discovery tally unique, 6/6 badge optional; save/reset works if enabled; failure graceful. Repeated mode switches do not leak listeners/GPU resources.
- All assets load, every project destination verified, build without console errors. Test Chrome/Edge desktop and mobile viewport; benchmark actual laptop, not just theoretical estimate.
- Public URL works, hash routes refresh, Pages build successful; README links live site only after verification.

## 8. Deployment strategy

1. Create a **separate** public repository named Muhammad-Uzair-888.github.io; keep current profile repo intact.
2. Scaffold Vite vanilla JS, install Three.js, commit source + lockfile. Use npm run dev, npm run build, npm run preview to test. Vite base is / for user site root.
3. Configure Settings → Pages → Source: GitHub Actions. On pushes to main, install locked dependencies, build dist, upload Pages artifact and deploy using official GitHub Pages workflow. Verify runner and Node compatibility at implementation.
4. Verify https://muhammad-uzair-888.github.io/ in desktop/mobile and Quick Mode fallback. Don't assert live deployment until checked.
5. Edit existing profile README Start Adventure anchor from #mission-log to the live URL only after testing. Leave the original profile links and graphics.

## 9. References and decisions

Official sources:
- Three.js documentation: https://threejs.org/docs/
- Vite static deploy: https://vite.dev/guide/static-deploy.html
- GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages

Portfolio facts and project links are drawn from the existing UZAIR QUEST README. World dimensions, positions, aesthetics, control parameters, targets and scope are proposed design decisions. No game or site has been implemented or deployed, no performance measurements conducted, and no CV/contact email invented.

**Next step:** implement Stage 2A — the playable vertical slice — only. Verify it locally before building all six buildings.
