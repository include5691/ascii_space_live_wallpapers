const SPIRAL_OLD_STARS = 6000;
const SPIRAL_ARM_STARS = 6500;
const SPIRAL_BULGE_STARS = 2200;
const SPIRAL_KNOTS = 70;
const SPIRAL_RADIUS = 10;
const ARM_START = 0.12;
const ARM_PITCH = 0.32;
const SPIRAL_PERIOD = 90;
const PATTERN_SPEED = 0.02;
const SPIRAL_ORBIT_STRIDE = 7;

const COLLISION_DISK_STARS = 3200;
const COLLISION_BULGE_STARS = 500;
const COLLISION_SCALE = 6;
const COLLISION_SPEED = 0.4;
const SOFTENING = 0.12;
const PERICENTER = 1.25;
const START_ANOMALY = -2.35;
const FRICTION = 0.3;
const FRICTION_REACH = 0.8;
const MAX_STEP = 0.015;
const TILTS = [[0.25, 0.3], [1.05, 2.1]];
const TAIL_GAIN = 4;
const ESCAPE_START = 6;
const ESCAPE_END = 9;

const CLUSTER_STARS = 16000;
const CLUSTER_CORE = 2.2;
const CLUSTER_LIMIT = 16;
const CLUSTER_PERIOD = 160;
const CLUSTER_TYPES = [
    {share: 0.03, color: [1, 0.6, 0.32], glow: [2, 4]},
    {share: 0.02, color: [0.65, 0.78, 1], glow: [1.2, 2]},
    {share: 0.01, color: [0.55, 0.7, 1], glow: [1.5, 2.5]},
    {share: 0.94, color: [1, 0.9, 0.74], glow: [0.15, 0.5]},
];

const PILLAR_SCALE = 0.027191;
const PILLAR_CENTER = [601.6, 667.5];
const PILLAR_TIPS = [[518, 173, -1.8], [776, 353, 0], [876, 548, 1.8]];
const PILLAR_SKY = 300;
const PILLAR_DISTANCE = 46;
const PILLAR_SHARES = [0.5, 0.3, 0.2];
const PILLAR_STARS = [
    [136, 353, 5], [525, 494, 3], [395, 68, 2], [842, 160, 1.5], [1200, 1165, 1.5], [1125, 988, 1.2],
    [97, 213, 1.2], [147, 467, 1], [242, 366, 1], [890, 103, 1], [1240, 907, 1],
];
const PILLAR_FIELD_STARS = 400;
const PILLAR_MOTES = 400;
const EVAPORATION_TIME = 30;
const EVAPORATION_LENGTH = 5;
const TWINKLE_PERIOD = [2, 6];
const PHOTO_STAR_COLOR = [1, 0.8, 0.65];
const HALPHA_COLOR = [0.75, 0.85, 0.35];
const OIII_COLOR = [0.2, 0.62, 0.95];

const OLD_COLOR = [1, 0.86, 0.66];
const COMPANION_OLD_COLOR = [0.9, 0.9, 1];
const YOUNG_COLOR = [0.55, 0.7, 1];
const NEBULA_COLOR = [1, 0.4, 0.55];
const BULGE_COLOR = [1, 0.8, 0.55];

export function randomStream(seed) {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

export function gaussian(random) {
    return Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
}

function exponentialRadius(random, scale, limit) {
    let radius;
    do
        radius = -scale * Math.log(1 - random()) * (1 + random()) / 2;
    while (radius > limit);
    return radius;
}

function setColor(colors, index, color, brightness) {
    colors[index * 3] = color[0] * brightness;
    colors[index * 3 + 1] = color[1] * brightness;
    colors[index * 3 + 2] = color[2] * brightness;
}

export class SpiralGalaxy {
    constructor(seed = 7) {
        const random = randomStream(seed);
        this.count = SPIRAL_OLD_STARS + SPIRAL_ARM_STARS + SPIRAL_BULGE_STARS;
        this.positions = new Float32Array(this.count * 3);
        this.colors = new Float32Array(this.count * 3);
        const knots = Array.from({length: SPIRAL_KNOTS}, () => ({
            arm: random() < 0.5 ? 0 : 1,
            radius: ARM_START + 0.2 + 0.75 * random(),
        }));
        const stars = [];
        for (let k = 0; k < SPIRAL_OLD_STARS; k++) {
            const radius = 0.05 + exponentialRadius(random, 0.3, 1.1);
            stars.push({kind: 'old', radius, phase: 2 * Math.PI * random(),
                height: gaussian(random) * 0.03 * (1 + radius), glow: 0.4 + 0.5 * random()});
        }
        for (let k = 0; k < SPIRAL_ARM_STARS; k++) {
            const knot = random() < 0.1 ? knots[Math.floor(random() * SPIRAL_KNOTS)] : null;
            const radius = knot ? knot.radius + gaussian(random) * 0.015 : ARM_START + 0.95 * random() ** 0.8;
            stars.push({kind: knot ? 'knot' : 'arm', radius, arm: knot ? knot.arm : random() < 0.5 ? 0 : 1,
                spread: gaussian(random) * (knot ? 0.012 : 0.045) * (0.6 + radius),
                height: gaussian(random) * 0.012, glow: 0.6 + 0.8 * random()});
        }
        for (let k = 0; k < SPIRAL_BULGE_STARS; k++) {
            stars.push({kind: 'bulge', radius: exponentialRadius(random, 0.08, 0.4) + 0.01,
                tilt: Math.acos(2 * random() - 1), node: 2 * Math.PI * random(),
                phase: 2 * Math.PI * random(), glow: 0.5 + random()});
        }
        this._orbits = new Float64Array(this.count * SPIRAL_ORBIT_STRIDE);
        stars.forEach((star, index) => {
            const o = index * SPIRAL_ORBIT_STRIDE;
            this._orbits[o + 3] = 1 / Math.max(star.radius, star.kind === 'bulge' ? 0.15 : 0.18);
            if (star.kind === 'bulge') {
                this._orbits.set([star.radius * SPIRAL_RADIUS, Math.sin(star.tilt) * 0.7, star.phase], o);
                this._orbits.set([Math.cos(star.node), Math.sin(star.node), Math.cos(star.tilt)], o + 4);
                setColor(this.colors, index, BULGE_COLOR, star.glow * 1.4);
            } else if (star.kind === 'old') {
                this._orbits.set([star.radius * SPIRAL_RADIUS, star.height * SPIRAL_RADIUS, star.phase], o);
                setColor(this.colors, index, OLD_COLOR, star.glow);
            } else {
                const angle = star.arm * Math.PI - Math.log(star.radius / ARM_START) / Math.tan(ARM_PITCH);
                this._orbits.set([(star.radius + star.spread) * SPIRAL_RADIUS, star.height * SPIRAL_RADIUS, angle], o);
                setColor(this.colors, index, star.kind === 'knot' ? NEBULA_COLOR : YOUNG_COLOR,
                    star.glow * (star.kind === 'knot' ? 1.6 : 1));
            }
        });
    }

    update(time) {
        const positions = this.positions;
        const orbits = this._orbits;
        const spin = 2 * Math.PI * time / SPIRAL_PERIOD;
        const pattern = PATTERN_SPEED * time;
        const armsEnd = SPIRAL_OLD_STARS + SPIRAL_ARM_STARS;
        for (let index = 0; index < this.count; index++) {
            const o = index * SPIRAL_ORBIT_STRIDE;
            const p = index * 3;
            const reach = orbits[o];
            if (index >= SPIRAL_OLD_STARS && index < armsEnd) {
                const angle = orbits[o + 2] + pattern;
                positions[p] = reach * Math.cos(angle);
                positions[p + 1] = orbits[o + 1];
                positions[p + 2] = reach * Math.sin(angle);
                continue;
            }
            const angle = orbits[o + 2] + spin * orbits[o + 3];
            const x = reach * Math.cos(angle);
            const around = reach * Math.sin(angle);
            if (index < SPIRAL_OLD_STARS) {
                positions[p] = x;
                positions[p + 1] = orbits[o + 1];
                positions[p + 2] = around;
                continue;
            }
            const cosNode = orbits[o + 4];
            const sinNode = orbits[o + 5];
            const cosTilt = orbits[o + 6];
            positions[p] = x * cosNode - around * cosTilt * sinNode;
            positions[p + 1] = around * orbits[o + 1];
            positions[p + 2] = x * sinNode + around * cosTilt * cosNode;
        }
    }
}

export class StarCluster {
    constructor(seed = 23) {
        const random = randomStream(seed);
        this.count = CLUSTER_STARS;
        this.positions = new Float32Array(this.count * 3);
        this.colors = new Float32Array(this.count * 3);
        this._orbits = new Float32Array(this.count * 8);
        for (let index = 0; index < this.count; index++) {
            let radius;
            do
                radius = CLUSTER_CORE / Math.sqrt(Math.max(random(), 1e-6) ** (-2 / 3) - 1);
            while (radius > CLUSTER_LIMIT);
            const axis = unitVector(random);
            const helper = Math.abs(axis[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
            const first = normalized(crossed(axis, helper));
            const second = crossed(axis, first);
            const o = index * 8;
            for (let i = 0; i < 3; i++) {
                this._orbits[o + i] = first[i] * radius;
                this._orbits[o + 3 + i] = second[i] * radius;
            }
            this._orbits[o + 6] = 2 * Math.PI * random();
            this._orbits[o + 7] = 2 * Math.PI / CLUSTER_PERIOD / (1 + (radius / CLUSTER_CORE) ** 2) ** 0.75;
            let pick = random();
            const type = CLUSTER_TYPES.find(candidate => (pick -= candidate.share) < 0) ?? CLUSTER_TYPES.at(-1);
            setColor(this.colors, index, type.color, type.glow[0] + (type.glow[1] - type.glow[0]) * random());
        }
    }

    update(time) {
        const {positions} = this;
        const orbits = this._orbits;
        for (let index = 0; index < this.count; index++) {
            const o = index * 8;
            const angle = orbits[o + 6] + orbits[o + 7] * time;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            positions[index * 3] = orbits[o] * cos + orbits[o + 3] * sin;
            positions[index * 3 + 1] = orbits[o + 1] * cos + orbits[o + 4] * sin;
            positions[index * 3 + 2] = orbits[o + 2] * cos + orbits[o + 5] * sin;
        }
    }
}

function photoPoint([x, y, z], depth = 0) {
    const scale = PILLAR_SCALE * (1 + depth / PILLAR_DISTANCE);
    return [(x - PILLAR_CENTER[0]) * scale, (PILLAR_CENTER[1] - y) * scale, (z ?? 0) - depth];
}

export class Pillars {
    constructor(seed = 31) {
        const random = randomStream(seed);
        this.count = PILLAR_FIELD_STARS + PILLAR_STARS.length + PILLAR_MOTES;
        this.positions = new Float32Array(this.count * 3);
        this.colors = new Float32Array(this.count * 3);
        this._base = new Float32Array(PILLAR_STARS.length * 3);
        this._cycles = new Float32Array(PILLAR_STARS.length * 2);
        this._motes = new Float32Array(PILLAR_MOTES * 7);
        for (let index = 0; index < PILLAR_FIELD_STARS; index++) {
            this.positions.set([56 * random() - 28, 34 * random() - 17, 4 + 8 * random()], index * 3);
            setColor(this.colors, index, OLD_COLOR, 0.1 + 0.25 * random());
        }
        PILLAR_STARS.forEach(([x, y, glow], k) => {
            this.positions.set(photoPoint([x, y], PILLAR_SKY), (PILLAR_FIELD_STARS + k) * 3);
            setColor(this._base, k, PHOTO_STAR_COLOR, glow);
            this._cycles[k * 2] = TWINKLE_PERIOD[0] + (TWINKLE_PERIOD[1] - TWINKLE_PERIOD[0]) * random();
            this._cycles[k * 2 + 1] = random();
        });
        for (let k = 0; k < PILLAR_MOTES; k++) {
            let pick = random();
            const tip = PILLAR_TIPS[PILLAR_SHARES.findIndex(share => (pick -= share) < 0)] ?? PILLAR_TIPS.at(-1);
            const [x, y, z] = photoPoint(tip);
            this._motes.set([
                x + gaussian(random) * 0.8, y, z + gaussian(random) * 0.5, gaussian(random) * 0.4, random(),
                1 / (EVAPORATION_TIME * (0.7 + 0.6 * random())), 0.15 + 0.25 * random(),
            ], k * 7);
        }
    }

    update(time) {
        const {positions, colors} = this;
        const motes = this._motes;
        PILLAR_STARS.forEach((star, k) => {
            const gain = 0.75 + 0.25 * Math.sin(2 * Math.PI * (time / this._cycles[k * 2] + this._cycles[k * 2 + 1]));
            const o = (PILLAR_FIELD_STARS + k) * 3;
            for (let i = 0; i < 3; i++)
                colors[o + i] = this._base[k * 3 + i] * gain;
        });
        const first = PILLAR_FIELD_STARS + PILLAR_STARS.length;
        for (let k = 0; k < PILLAR_MOTES; k++) {
            const m = k * 7;
            const age = (motes[m + 4] + time * motes[m + 5]) % 1;
            const spread = 1 + 2 * age;
            const glow = Math.sin(Math.PI * age) * motes[m + 6];
            const o = (first + k) * 3;
            positions[o] = motes[m] + motes[m + 3] * spread + 0.3 * Math.sin(2 * Math.PI * (2 * age + motes[m + 4]));
            positions[o + 1] = motes[m + 1] + age * EVAPORATION_LENGTH;
            positions[o + 2] = motes[m + 2];
            for (let i = 0; i < 3; i++)
                colors[o + i] = (HALPHA_COLOR[i] + (OIII_COLOR[i] - HALPHA_COLOR[i]) * age) * glow;
        }
    }
}

function unitVector(random) {
    const z = 2 * random() - 1;
    const angle = 2 * Math.PI * random();
    const ring = Math.sqrt(1 - z * z);
    return [ring * Math.cos(angle), z, ring * Math.sin(angle)];
}

export function crossed(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

export function normalized(v) {
    const size = Math.hypot(...v);
    return v.map(x => x / size);
}

function tiltedBasis([inclination, node]) {
    const cosI = Math.cos(inclination);
    const sinI = Math.sin(inclination);
    const cosN = Math.cos(node);
    const sinN = Math.sin(node);
    return [[cosN, 0, sinN], [-sinN * cosI, sinI, cosN * cosI], [-sinN * sinI, -cosI, cosN * sinI]];
}

export class GalaxyCollision {
    constructor(seed = 11) {
        this._seed = seed;
        this.count = 2 * (COLLISION_DISK_STARS + COLLISION_BULGE_STARS);
        this.positions = new Float32Array(this.count * 3);
        this.colors = new Float32Array(this.count * 3);
        this.reset();
    }

    reset() {
        const random = randomStream(this._seed);
        const semi = PERICENTER * 2;
        const radius = semi / (1 + Math.cos(START_ANOMALY));
        const speed = Math.sqrt(2 / semi);
        const relative = [radius * Math.cos(START_ANOMALY), 0, radius * Math.sin(START_ANOMALY)];
        const velocity = [-speed * Math.sin(START_ANOMALY), 0, speed * (1 + Math.cos(START_ANOMALY))];
        this._cores = [
            {position: relative.map(v => v / 2), velocity: velocity.map(v => v / 2)},
            {position: relative.map(v => -v / 2), velocity: velocity.map(v => -v / 2)},
        ];
        this._time = 0;
        const perGalaxy = COLLISION_DISK_STARS + COLLISION_BULGE_STARS;
        this._stars = new Float32Array(this.count * 6);
        this._traits = [];
        this._cores.forEach((core, galaxy) => {
            const basis = tiltedBasis(TILTS[galaxy]);
            for (let k = 0; k < perGalaxy; k++) {
                const bulge = k >= COLLISION_DISK_STARS;
                const r = bulge ? exponentialRadius(random, 0.08, 0.35) + 0.03 : 0.18 + 0.9 * Math.sqrt(random());
                const angle = 2 * Math.PI * random();
                const local = [r * Math.cos(angle), bulge ? gaussian(random) * 0.08 : gaussian(random) * 0.015, r * Math.sin(angle)];
                const circular = Math.sqrt(r * r / (r * r + SOFTENING * SOFTENING) ** 1.5);
                const localVelocity = [-circular * Math.sin(angle), 0, circular * Math.cos(angle)];
                const world = [0, 1, 2].map(i => local[0] * basis[0][i] + local[1] * basis[1][i] + local[2] * basis[2][i]);
                const move = [0, 1, 2].map(i => localVelocity[0] * basis[0][i] + localVelocity[2] * basis[2][i]);
                const index = galaxy * perGalaxy + k;
                for (let i = 0; i < 3; i++) {
                    this._stars[index * 6 + i] = core.position[i] + world[i];
                    this._stars[index * 6 + 3 + i] = core.velocity[i] + move[i];
                }
                this._traits.push({
                    bulge,
                    galaxy,
                    young: !bulge && random() < 0.3,
                    nebula: !bulge && random() < 0.05,
                    glow: 0.5 + random(),
                });
            }
        });
        this._paint();
    }

    advance(dt) {
        let remaining = dt * COLLISION_SPEED;
        while (remaining > 1e-6) {
            const step = Math.min(remaining, MAX_STEP);
            this._step(step);
            remaining -= step;
        }
        this._paint();
    }

    _step(dt) {
        const [a, b] = this._cores;
        const separation = a.position.map((v, i) => b.position[i] - v);
        const r2 = separation.reduce((sum, v) => sum + v * v, 0) + SOFTENING * SOFTENING;
        const distance = Math.sqrt(r2);
        const drag = FRICTION * Math.exp(-distance / FRICTION_REACH);
        const relativeVelocity = a.velocity.map((v, i) => b.velocity[i] - v);
        for (let i = 0; i < 3; i++) {
            const pull = separation[i] / (r2 * distance);
            const brake = drag * relativeVelocity[i] / 2;
            a.velocity[i] += (pull + brake) * dt;
            b.velocity[i] += (-pull - brake) * dt;
        }
        this._cores.forEach(core => {
            for (let i = 0; i < 3; i++)
                core.position[i] += core.velocity[i] * dt;
        });

        const stars = this._stars;
        const [ax, ay, az] = a.position;
        const [bx, by, bz] = b.position;
        const softening = SOFTENING * SOFTENING;
        for (let index = 0; index < this.count; index++) {
            const o = index * 6;
            const x = stars[o];
            const y = stars[o + 1];
            const z = stars[o + 2];
            const adx = ax - x;
            const ady = ay - y;
            const adz = az - z;
            const ar2 = adx * adx + ady * ady + adz * adz + softening;
            const aPull = 1 / (ar2 * Math.sqrt(ar2));
            const bdx = bx - x;
            const bdy = by - y;
            const bdz = bz - z;
            const br2 = bdx * bdx + bdy * bdy + bdz * bdz + softening;
            const bPull = 1 / (br2 * Math.sqrt(br2));
            stars[o + 3] += (adx * aPull + bdx * bPull) * dt;
            stars[o + 4] += (ady * aPull + bdy * bPull) * dt;
            stars[o + 5] += (adz * aPull + bdz * bPull) * dt;
            stars[o] += stars[o + 3] * dt;
            stars[o + 1] += stars[o + 4] * dt;
            stars[o + 2] += stars[o + 5] * dt;
        }
        this._time += dt;
    }

    _paint() {
        const burst = Math.min(Math.max((this._time - 9) / 4, 0), 1);
        const [ax, ay, az] = this._cores[0].position;
        const [bx, by, bz] = this._cores[1].position;
        const {positions, colors} = this;
        const stars = this._stars;
        const traits = this._traits;
        for (let index = 0; index < traits.length; index++) {
            const trait = traits[index];
            const o = index * 6;
            const p = index * 3;
            const x = stars[o];
            const y = stars[o + 1];
            const z = stars[o + 2];
            positions[p] = x * COLLISION_SCALE;
            positions[p + 1] = y * COLLISION_SCALE;
            positions[p + 2] = z * COLLISION_SCALE;
            const reach = Math.min(Math.hypot(x - ax, y - ay, z - az), Math.hypot(x - bx, y - by, z - bz));
            const escape = 1 - Math.min(Math.max((reach - ESCAPE_START) / (ESCAPE_END - ESCAPE_START), 0), 1);
            const tail = (1 + TAIL_GAIN * Math.min(Math.max((reach - 1.2) / 2, 0), 1)) * escape;
            if (trait.bulge)
                setColor(colors, index, BULGE_COLOR, trait.glow * 1.3 * escape);
            else if (trait.nebula)
                setColor(colors, index, NEBULA_COLOR, trait.glow * (0.3 + 2 * burst) * tail);
            else if (trait.young)
                setColor(colors, index, YOUNG_COLOR, trait.glow * (0.9 + 0.6 * burst) * tail);
            else
                setColor(colors, index, trait.galaxy ? OLD_COLOR : COMPANION_OLD_COLOR, trait.glow * 0.8 * tail);
        }
    }
}
