import test from 'node:test';
import assert from 'node:assert/strict';
import { concentrationFactor, jInTable } from '../js/fan.js';

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} != ${expected}`);

test('n0 reproduces the course table at its entries', () => {
    const k0 = [0.4, 0.5, 0.7, 1.0, 1.5, 2.0];
    const uniform = [3.7, 3.5, 3.3, 3.0, 2.7, 2.5];
    const sand = [4.7, 4.5, 4.1, 3.8, 3.4, 3.2];
    k0.forEach((k, i) => {
        near(concentrationFactor(k, 0), uniform[i]);
        near(concentrationFactor(k, 0.5), sand[i]);
    });
});

test('n0 interpolates linearly in K0 and j, and holds outside the table', () => {
    near(concentrationFactor(0.6, 0.5), 4.3);
    near(concentrationFactor(0.5, 0.25), 4.0);
    near(concentrationFactor(0.2, 0.5), 4.7);
    near(concentrationFactor(3.0, 0), 2.5);
    near(concentrationFactor(0.5, 1), 4.5);
    assert.equal(jInTable(0.5), true);
    assert.equal(jInTable(1), false);
});
