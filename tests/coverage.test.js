import System from 'system';

import {isAreaCovered} from '../coverage.js';

const area = {x: 0, y: 32, width: 1920, height: 1048};
const cases = [
    ['no windows', [], false],
    ['one window filling the area', [area], true],
    ['a larger window', [{x: -10, y: 0, width: 2000, height: 1200}], true],
    ['two tiled halves', [{x: 0, y: 32, width: 960, height: 1048}, {x: 960, y: 32, width: 960, height: 1048}], true],
    ['halves with a one pixel gap', [{x: 0, y: 32, width: 959, height: 1048}, {x: 960, y: 32, width: 960, height: 1048}], false],
    ['a large floating window', [{x: 100, y: 100, width: 1700, height: 900}], false],
    ['four overlapping quarters',
        [{x: 0, y: 32, width: 1000, height: 600}, {x: 900, y: 32, width: 1020, height: 600},
            {x: 0, y: 500, width: 1000, height: 580}, {x: 900, y: 500, width: 1020, height: 580}], true],
    ['a window on another monitor', [{x: 1920, y: 0, width: 1920, height: 1080}], false],
];

let failures = 0;
for (const [name, covers, expected] of cases) {
    const actual = isAreaCovered(area, covers);
    if (actual !== expected) {
        failures++;
        printerr(`FAIL ${name}: expected ${expected}, got ${actual}`);
    }
}
print(`${cases.length - failures}/${cases.length} passed`);
if (failures)
    System.exit(1);
