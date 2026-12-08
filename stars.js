import Cogl from 'gi://Cogl';

import {GALAXY_GAIN, GALAXY_RANGE} from './frame.js';

const MARGIN = 1;
const POINT_SIZE = 4;
const BYTES_PER_STAR = 3 * Float32Array.BYTES_PER_ELEMENT;
const FAR_AWAY = 1e30;

const SPLAT_VERTEX_DECLARATIONS = `
uniform vec3 star_origin;
uniform vec3 star_forward;
uniform vec3 star_right;
uniform vec3 star_up;
uniform vec4 star_shadow;
uniform vec3 star_view;
uniform vec2 star_cells;
in vec3 star_color;
out vec3 splat_light;
out vec2 splat_cell;
`;

// Cogl flips Y when drawing into an offscreen framebuffer, so clip Y is negated to keep grid row 0 in texture row 0.
const SPLAT_VERTEX = `
vec3 relative = cogl_position_in.xyz - star_origin;
float depth = dot(relative, star_forward);
vec2 screen = vec2(dot(relative, star_right), dot(relative, star_up)) / (depth * star_view.x);
vec2 shadowOffset = screen - star_shadow.xy;
bool hidden = depth <= 0.0 || (depth > star_shadow.z && dot(shadowOffset, shadowOffset) < star_shadow.w);
splat_cell = vec2((screen.x / star_view.y + 0.5) * star_cells.x, (0.5 - screen.y / 2.0) * star_cells.y) - 0.5;
float cells = star_cells.y / (2.0 * star_view.x * max(depth, star_view.z));
splat_light = star_color * (${GALAXY_GAIN.toFixed(6)} * cells * cells);
vec2 clip = (splat_cell + ${(MARGIN + 0.5).toFixed(1)}) / (star_cells + ${(2 * MARGIN).toFixed(1)}) * 2.0 - 1.0;
cogl_position_out = hidden ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(clip.x, -clip.y, 0.0, 1.0);
`;

const SPLAT_FRAGMENT_DECLARATIONS = `
in vec3 splat_light;
in vec2 splat_cell;
`;

const SPLAT_FRAGMENT = `
vec2 share = max(1.0 - abs(gl_FragCoord.xy - ${(MARGIN + 0.5).toFixed(1)} - splat_cell), 0.0);
cogl_color_out = vec4(splat_light * share.x * share.y, 0.0);
`;

const TONE_FRAGMENT = `
cogl_color_out = vec4(floor(sqrt(min(cogl_color_out.rgb / ${GALAXY_RANGE.toFixed(1)}, 1.0)) * 255.0) / 255.0, 1.0);
`;

function createOffscreen(texture) {
    const framebuffer = Cogl.Offscreen.new_with_texture(texture);
    framebuffer.allocate();
    framebuffer.orthographic(0, 0, texture.get_width(), texture.get_height(), -1, 1);
    return framebuffer;
}

function bytesOf(array, count) {
    return new Uint8Array(array.buffer, array.byteOffset, count * BYTES_PER_STAR);
}

export class StarSplat {
    constructor(context, target) {
        this._context = context;
        this._target = target;
        this._targetFramebuffer = createOffscreen(target);
        this._columns = target.get_width();
        this._rows = target.get_height();
        const light = Cogl.Texture2D.new_with_format(context,
            this._columns + 2 * MARGIN, this._rows + 2 * MARGIN, Cogl.PixelFormat.RGBA_FP_32323232);
        this._lightFramebuffer = createOffscreen(light);

        this._splat = Cogl.Pipeline.new(context);
        this._splat.add_snippet(Cogl.Snippet.new(Cogl.SnippetHook.VERTEX, SPLAT_VERTEX_DECLARATIONS, SPLAT_VERTEX));
        this._splat.add_snippet(Cogl.Snippet.new(Cogl.SnippetHook.FRAGMENT, SPLAT_FRAGMENT_DECLARATIONS, SPLAT_FRAGMENT));
        this._splat.set_point_size(POINT_SIZE);
        this._splat.set_blend('RGBA = ADD(SRC_COLOR, DST_COLOR)');
        this._locations = new Map();

        this._tone = Cogl.Pipeline.new(context);
        this._tone.set_layer_texture(0, light);
        this._tone.set_layer_filters(0, Cogl.PipelineFilter.NEAREST, Cogl.PipelineFilter.NEAREST);
        this._tone.add_snippet(Cogl.Snippet.new(Cogl.SnippetHook.FRAGMENT, null, TONE_FRAGMENT));

        this._capacity = 0;
        this._primitive = null;
    }

    draw(particles, projection) {
        const {count} = particles;
        this._lightFramebuffer.clear4f(Cogl.BufferBit.COLOR, 0, 0, 0, 0);
        if (count) {
            this._upload(particles);
            this._setUniforms(projection);
            this._primitive.set_n_vertices(count);
            this._primitive.draw(this._lightFramebuffer, this._splat);
        }

        const width = this._columns + 2 * MARGIN;
        const height = this._rows + 2 * MARGIN;
        this._targetFramebuffer.draw_textured_rectangle(this._tone, 0, 0, this._columns, this._rows,
            MARGIN / width, MARGIN / height, (MARGIN + this._columns) / width, (MARGIN + this._rows) / height);
    }

    _upload({count, positions, colors}) {
        const capacity = positions.length / 3;
        if (capacity !== this._capacity) {
            this._positions = Cogl.AttributeBuffer.new_with_size(this._context, capacity * BYTES_PER_STAR);
            this._colors = Cogl.AttributeBuffer.new_with_size(this._context, capacity * BYTES_PER_STAR);
            this._primitive = Cogl.Primitive.new_with_attributes(Cogl.VerticesMode.POINTS, 0, [
                Cogl.Attribute.new(this._positions, 'cogl_position_in', BYTES_PER_STAR, 0, 3, Cogl.AttributeType.FLOAT),
                Cogl.Attribute.new(this._colors, 'star_color', BYTES_PER_STAR, 0, 3, Cogl.AttributeType.FLOAT),
            ]);
            this._capacity = capacity;
        }
        this._positions.set_data(0, bytesOf(positions, count), count * BYTES_PER_STAR);
        this._colors.set_data(0, bytesOf(colors, count), count * BYTES_PER_STAR);
    }

    _setUniforms({origin, forward, right, up, fov, doubleAspect, nearest, shadow}) {
        const [shadowX, shadowY, shadowDepth, shadowRadiusSquared] = shadow;
        for (const [name, components, values] of [
            ['star_origin', 3, origin],
            ['star_forward', 3, forward],
            ['star_right', 3, right],
            ['star_up', 3, up],
            ['star_shadow', 4, [shadowX, shadowY, Math.min(shadowDepth, FAR_AWAY), shadowRadiusSquared]],
            ['star_view', 3, [fov, doubleAspect, nearest]],
            ['star_cells', 2, [this._columns, this._rows]],
        ]) {
            if (!this._locations.has(name))
                this._locations.set(name, this._splat.get_uniform_location(name));
            this._splat.set_uniform_float(this._locations.get(name), components, 1, values);
        }
    }
}
