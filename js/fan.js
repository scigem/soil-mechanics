// Concentration factor of ground at rest, from the earth pressure coefficient.
//
// Shared by footing-settlement.js and newmarks-chart.js. The table is the one
// in the course notes (3D Settlement, "The Concentration Factor"): the
// concentration factor n0 of ground at rest, far from failure, set by K0 and by
// the exponent j with which stiffness grows with stress. Rows are given for
// j = 0 (stiffness uniform with depth) and j = 0.5 (sand). Values between table
// entries are interpolated linearly; outside the table they are held at the
// end values.

const K0_TABLE = [0.4, 0.5, 0.7, 1.0, 1.5, 2.0];
const N0_UNIFORM = [3.7, 3.5, 3.3, 3.0, 2.7, 2.5];  // j = 0
const N0_SAND = [4.7, 4.5, 4.1, 3.8, 3.4, 3.2];     // j = 0.5
const J_TABLE_MAX = 0.5;

function interpolate(xs, ys, x) {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[xs.length - 1]) return ys[ys.length - 1];
    let i = 1;
    while (xs[i] < x) i += 1;
    const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]);
    return ys[i - 1] + t * (ys[i] - ys[i - 1]);
}

// n0 for a given K0 and stiffness exponent j. j above the table's 0.5 is held
// at 0.5; the caller can report that with jInTable().
function concentrationFactor(k0, j = J_TABLE_MAX) {
    const uniform = interpolate(K0_TABLE, N0_UNIFORM, k0);
    const sand = interpolate(K0_TABLE, N0_SAND, k0);
    const share = Math.max(0, Math.min(1, j / J_TABLE_MAX));
    return uniform + share * (sand - uniform);
}

function jInTable(j) {
    return j >= 0 && j <= J_TABLE_MAX + 1e-9;
}

export { concentrationFactor, jInTable, K0_TABLE, N0_UNIFORM, N0_SAND };
