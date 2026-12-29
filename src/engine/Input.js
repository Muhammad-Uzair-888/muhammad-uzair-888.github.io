const keys = {
  w: 'up',
  arrowup: 'up',
  s: 'down',
  arrowdown: 'down',
  a: 'left',
  arrowleft: 'left',
  d: 'right',
  arrowright: 'right'
};

export function joystickVector(dx, dy, radius, deadZone = .14) {
  const length = Math.hypot(dx, dy);
  const ratio = Math.min(1, length / Math.max(1, radius));

  if (ratio <= deadZone || !length) {
    return [0, 0];
  }

  const speed = (ratio - deadZone) / (1 - deadZone);

  return [
    dx / length * speed,
    dy / length * speed
  ];
}

export class Input {
  constructor(root, onAction) {
    this.root = root;
    this.keys = new Set();
    this.stick = [0, 0];
    this.pointer = null;
    this.enabled = true;

    this.abort = new AbortController();
    const signal = this.abort.signal;

    window.addEventListener('keydown', e => {
      if (
        !this.enabled ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target?.closest?.('input,select,textarea,[contenteditable]')
      ) return;

      const k = e.key.toLowerCase();

      if (keys[k]) {
        e.preventDefault();
        this.keys.add(keys[k]);
      } else if (
        !e.repeat &&
        ['e', 'm', 'home', 'escape'].includes(k)
      ) {
        e.preventDefault();
        onAction(k);
      }
    }, { signal });

    window.addEventListener('keyup', e => {
      this.keys.delete(keys[e.key.toLowerCase()]);
    }, { signal });

    window.addEventListener('blur', () => {
      this.clear();
    }, { signal });

    document.addEventListener('visibilitychange', () => {
      this.clear();
    }, { signal });

    this.pad = root.querySelector('.joystick');

    if (!this.pad) return;

    this.knob = this.pad.querySelector('.joystick-knob');

    const move = e => {
      if (e.pointerId !== this.pointer) return;

      e.preventDefault();

      const bounds = this.pad.getBoundingClientRect();

      const dx = e.clientX - (bounds.left + bounds.width / 2);
      const dy = e.clientY - (bounds.top + bounds.height / 2);

      const radius = Math.max(
        1,
        (bounds.width - this.knob.offsetWidth) / 2 - 5
      );

      const length = Math.hypot(dx, dy);
      const scale = length > radius ? radius / length : 1;

      this.stick = joystickVector(dx, dy, radius);

      this.knob.style.transform =
        'translate(-50%,-50%) translate(' +
        dx * scale + 'px,' +
        dy * scale + 'px)';
    };

    this.pad.addEventListener('pointerdown', e => {
      e.preventDefault();

      if (
        !this.enabled ||
        this.pointer !== null ||
        (e.pointerType === 'mouse' && e.button !== 0)
      ) return;

      this.pointer = e.pointerId;

      this.pad.setPointerCapture(e.pointerId);
      this.pad.classList.add('held');

      move(e);
    }, { signal });

    this.pad.addEventListener('pointermove', move, { signal });

    for (const type of [
      'pointerup',
      'pointercancel',
      'lostpointercapture'
    ]) {
      this.pad.addEventListener(type, e => {
        if (e.pointerId === this.pointer) {
          this.resetStick();
        }
      }, { signal });
    }

    for (const type of [
      'contextmenu',
      'selectstart',
      'dragstart'
    ]) {
      this.pad.addEventListener(type, e => {
        e.preventDefault();
      }, { signal });
    }
  }

  resetStick() {
    const id = this.pointer;

    this.pointer = null;
    this.stick = [0, 0];

    if (id !== null && this.pad?.hasPointerCapture(id)) {
      this.pad.releasePointerCapture(id);
    }

    this.pad?.classList.remove('held');

    if (this.knob) {
      this.knob.style.transform = 'translate(-50%,-50%)';
    }
  }

  clear() {
    this.keys.clear();
    this.resetStick();
  }

  vector() {
    const x =
      Number(this.keys.has('right')) -
      Number(this.keys.has('left'));

    const y =
      Number(this.keys.has('down')) -
      Number(this.keys.has('up'));

    if (x || y) {
      const length = Math.hypot(x, y);
      return [x / length, y / length];
    }

    return this.enabled ? this.stick : [0, 0];
  }

  dispose() {
    this.clear();
    this.abort.abort();
  }
}