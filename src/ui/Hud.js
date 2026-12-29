export function adventure() {
  return `
    <main class="adventure">

      <header class="game-top">

        <button class="brand plain"
                data-action="menu"
                aria-label="Return to main menu">
          <span class="brandmark">◇</span>
          UZAIR QUEST
        </button>

        <div class="game-nav">

          <button class="button" data-action="map">
            Map <kbd>M</kbd>
          </button>

          <button class="button" data-action="home">
            Plaza
          </button>

          <button class="button"
                  data-action="settings"
                  aria-label="Settings">
            ⚙ <span>Settings</span>
          </button>

          <button class="button primary" data-action="quick">
            Quick Portfolio ↗
          </button>

        </div>
      </header>

      <div class="game-stage">

        <canvas tabindex="0"
          aria-label="Isometric realm. Use WASD or arrow keys to move,
          E to interact, M for map, Home for plaza and Escape for menu.">
        </canvas>

        <div class="world-labels" aria-hidden="true"></div>

        <div class="game-location">

          <span class="eyebrow">THE DEVELOPER'S REALM</span>

          <strong id="current-location">
            Portal Plaza
          </strong>

          <small id="location-detail">
            Explore the six landmarks
          </small>

        </div>

        <div class="discovery" aria-live="polite">

          <div class="discovery-text">
            <span>WORLD DISCOVERY</span>
            <b id="discovery-count">0 / 6</b>
          </div>

          <div class="discovery-track"
               id="discovery-track">
          </div>

          <div id="explorer-badge" hidden>
            ★ Explorer badge unlocked
          </div>

        </div>

        <div class="minimap" aria-hidden="true">

          <div class="mini-road"></div>

          <div class="mini-places">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>

          <div id="mini-player"></div>

        </div>

        <div class="game-bottom">

          <div class="joystick"
               role="group"
               aria-label="Touch movement joystick. Drag in any direction.">

            <span class="joystick-ring"
                  aria-hidden="true">
            </span>

            <span class="joystick-knob"
                  aria-hidden="true">
            </span>

          </div>

          <div class="game-hint">

            <div id="interaction-hint">
              Walk to a landmark entrance, or open the map.
            </div>

            <button id="interact-btn"
                    class="button primary"
                    data-action="interact"
                    hidden>
              Interact <kbd>E</kbd>
            </button>

          </div>

        </div>

      </div>

      <footer class="game-footer">

        <span>
          <kbd>W</kbd>
          <kbd>A</kbd>
          <kbd>S</kbd>
          <kbd>D</kbd>
          / Arrow keys · Move
        </span>

        <span>
          <kbd>E</kbd> Interact ·
          <kbd>M</kbd> Map ·
          <kbd>Esc</kbd> Back
        </span>

        <span>Original 2.5D realm</span>

      </footer>

      <dialog id="overlay" aria-labelledby="dialog-title">

        <div class="dialog-head">

          <div>
            <span class="eyebrow" id="dialog-eyebrow">
              LANDMARK
            </span>

            <h2 id="dialog-title"></h2>
          </div>

          <button class="button close"
                  data-action="close"
                  aria-label="Close panel">
            ×
          </button>

        </div>

        <div id="dialog-content" class="dialog-content"></div>

      </dialog>

    </main>
  `;
}

export function updateDiscovery(root, d) {
  root.querySelector('#discovery-count').textContent =
    d.count + ' / 6';

  root.querySelector('#discovery-track').innerHTML =
    Array.from(
      { length: 6 },
      (_, i) => `<i class="${i < d.count ? 'filled' : ''}"></i>`
    ).join('');

  root.querySelector('#explorer-badge').hidden =
    d.count !== 6;
}