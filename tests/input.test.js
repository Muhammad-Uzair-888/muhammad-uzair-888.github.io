import { test } from 'node:test';
import assert from 'node:assert/strict';

import { joystickVector } from '../src/engine/Input.js';

test('joystick dead zone avoids accidental movement', () => {
  assert.deepEqual(
    joystickVector(3, 3, 40),
    [0, 0]
  );
});

test('joystick supports analog speed', () => {
  let [x, y] = joystickVector(20, 0, 40);

  assert.ok(x > 0 && x < 1);
  assert.equal(y, 0);
});

test('diagonal movement is normalized and capped', () => {
  let [x, y] = joystickVector(100, 100, 40);

  assert.ok(Math.abs(Math.hypot(x, y) - 1) < 1e-9);
  assert.equal(x, y);
});

test('joystick supports up and left', () => {
  assert.deepEqual(
    joystickVector(-40, 0, 40),
    [-1, 0]
  );

  assert.deepEqual(
    joystickVector(0, -40, 40),
    [0, -1]
  );
});