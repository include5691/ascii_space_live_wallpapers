# ASCII Space Live Wallpapers

A live ASCII-art space wallpaper for GNOME and Wallpaper Engine, rendered on the GPU: black holes, neutron stars, stars, wormholes, galaxies, the solar system and famous spacecraft.

Light rays bend around the black hole, so the far side of the disk shows up above and below it. The scene is drawn as colored ASCII characters. The disk spins, stars twinkle, and the camera turns toward your cursor. The lock screen shows the same black hole as a still image.

![Space Wallpaper](assets/preview.png)

![Lock screen](assets/lock.png)

## Gallery

| | |
| --- | --- |
| ![A black hole tearing apart a star](assets/gallery/pair.png)<br>A black hole tears apart a star and fires jets | ![Earth](assets/gallery/earth.png)<br>Earth at the real time of day |
| ![Quasar](assets/gallery/quasar.png)<br>Quasar | ![Crab Nebula](assets/gallery/crab.png)<br>Crab Nebula |
| ![Ringed planet](assets/gallery/planet.png)<br>Ringed planet | ![Wormhole](assets/gallery/wormhole.png)<br>Wormhole |
| ![Spiral galaxy](assets/gallery/spiral.png)<br>Spiral galaxy | ![Galaxy collision](assets/gallery/collision.png)<br>Galaxy collision |
| ![Pillars of Creation](assets/gallery/pillars.png)<br>Pillars of Creation | ![Big Bang](assets/gallery/big-bang.png)<br>Big Bang plasma |
| ![Solar system birth](assets/gallery/birth.png)<br>Solar system birth | ![Solar system](assets/gallery/solar-system.png)<br>Solar system with planet names |
| ![James Webb telescope](assets/gallery/webb.png)<br>James Webb telescope | ![Cassini at Saturn](assets/gallery/cassini.png)<br>Cassini at Saturn |

## Features

- Real-time ray tracing of light around a black hole, in a GLSL shader.
- Drawn as ASCII characters in the scene's own colors, from ` .:-+=*%#@`.
- Nine object types:
  - a spinning black hole with an accretion disk. Spin drags space around it, which squashes the shadow into a D shape, and pulls the disk's inner edge closer, following the Kerr ISCO;
  - a lone neutron star (pulsar) with rotating hot spots and sweeping beams, and no disk, like most real pulsars;
  - a Sun-like star with limb darkening, granulation, sunspots and a corona;
  - a wormhole: its mouth bends light like a black hole, and through its throat you see another universe with a spinning spiral galaxy;
  - a ringed planet: a banded gas giant with a storm, lit by a sun, with rings that it shadows and that shadow it, and three moons on tilted orbits. Next to a star, it is lit by that star;
  - Earth: real continents from a world map, oceans with sun glint, drifting clouds, polar ice, a blue atmosphere, city lights and green auroras on the night side, the Moon with dark maria, the ISS and a Starlink train;
  - a quasar, shown alone: a giant black hole with a hot blue-white disk, jets with bright knots far longer than the disk, and a faint host galaxy;
  - a Dyson swarm, shown alone: a Sun-like star circled by six tilted rings of solar collectors. Their sunlit faces glint on the far side, their dark backs cross the star's face, and a few panels are still missing;
  - the Crab Nebula, shown alone: a pulsar inside a blue synchrotron glow with red and yellow filaments, a bright inner ring, polar jets and ripples that run outward.
- A deep sky mode, where every object sits under its real sky:
  - a spiral galaxy with a yellow bulge, blue trailing arms and pink star-forming knots, turning slowly in black intergalactic space dotted with faint far galaxies, as in the Hubble Deep Field;
  - two spiral galaxies colliding: a real gravity simulation of thousands of stars. They swing past each other, throw out long tidal tails, fall back and merge, then it starts again. Far galaxies dot the black sky around them;
  - a globular star cluster: 16,000 old stars packed into a bright core, with orange giants and blue stragglers, slowly orbiting high in the halo, with the Milky Way's glowing disk and yellow bulge spread out below;
  - the Pillars of Creation in the Eagle Nebula, drawn from the 2014 Hubble photo: three dust columns with gold-rimmed heads and dark brown trunks, rising out of mist in front of a distant teal oxygen haze. The columns are solid 3D bodies grown from the photo's outlines, so they turn as real objects when the camera moves while the haze stays far behind. Their rims shimmer, gas boils off the tips and the bright stars twinkle. Behind them lie the dense star clouds of the Milky Way plane;
  - the Big Bang: the history of the universe in 3 minutes. A tiny point flashes, space inflates into white-hot plasma that churns and cools to red, the fog clears into the cosmic microwave background, the dark ages pass, the first stars ignite, thousands of galaxies gather into the filaments of the cosmic web, and the camera settles on a spiral galaxy under today's stars. Then it starts again;
  - the birth of the solar system, 4.6 billion years ago, in 3 minutes. A massive sibling star explodes and its shock wave squeezes a cold, dark cloud of gas and dust and seeds it with radioactive aluminium-26. The cloud collapses from the inside out, spins up and flattens into a disk around a hidden orange protostar that fires jets from its poles and carves cavities in the cloud. Dust settles into rock inside the frost line and ice outside it, and the frost line creeps inward as the disk cools. Jupiter forms first and clears a gap, then Saturn, Uranus and Neptune; Mars is done early. The young Sun's X-ray and UV light boil the outer gas away while the inner gas falls onto the Sun, which shrinks and settles into steady hydrogen burning. The sky is the glowing nebula of the Sun's birth cluster, full of young blue stars. Mercury, Venus and Earth grow from colliding rocks, Theia hits the young Earth and the debris forms the Moon, and the leftovers stay as the asteroid and Kuiper belts. Then it starts again;
  - the solar system: eight planets with their own looks, faint orbit lines, an asteroid belt and Saturn's rings. The Moon circles Earth, four moons circle Jupiter and Titan circles Saturn. Their shadows cross the planets, and they go dark in the planets' shadows. The center is any object you pick: the Sun, a black hole, a neutron star or a wormhole. The center lights everything; a black hole, neutron star or wormhole also bends the light. Planet names can be shown in the same pixel font. The Milky Way crosses the sky at its real tilt to the planets' orbits.
    - with Cosmic events on, the solar system reacts to its center:
      - a black hole pulls the planets in one by one and tears each planet and its moons into a cloud of fragments. The fragments swirl around it, heat up, feed its disk or fly away, then the system starts again;
      - a wormhole is lighter than the Sun, so the planets escape on real gravity paths and fly apart into space, then the system starts again;
      - a neutron star is heavier than the Sun, so the planets keep orbiting, but its pulsar wind blows glowing tails off every planet.
- A spacecraft mode with fourteen famous missions:
  - the James Webb telescope: a gold mirror of 18 hexagon segments with its secondary mirror on three struts, the instrument module and the tower, above a wrinkled purple five-layer sunshield with its booms, pallets and trim flap. Below the shield are the bus, the solar array and the high-gain antenna, lit by the Sun from below. It rocks slowly;
  - the Hubble telescope: the silver tube with its open aperture door, the faceted equipment bays, two solar wings and two high-gain antennas, high above the clouds of the Earth;
  - SpaceX Starship in Earth orbit: the steel hull with its black heat tiles, forward and aft flaps, windows and six Raptor engines, slowly rolling above the Earth;
  - Voyager: its big white dish turned toward the far Sun on a truss, the gold-banded bus with the golden record, three RTGs on their boom, the science boom with the cosmic ray box and the scan platform cameras, the long magnetometer boom and the radio antennas;
  - New Horizons at Pluto: the gold triangular body with its big dish, RTG with fins and LORRI camera, flying past Pluto with its bright heart, dark whale and blue haze, and Charon behind;
  - the Parker Solar Probe: its heat shield turned to the Sun, the hexagonal body, radiators, small angled solar wings and magnetometer boom, right next to a huge Sun with granules, sunspots, corona streamers and prominences;
  - Juno at Jupiter: the spinning hexagonal body with its three long solar wings, the magnetometer on one wing and the dish, above Jupiter's pole and its ring of swirling cyclones;
  - the Galileo probe in Jupiter: the probe hangs under its striped parachute and sinks through amber haze, above a moving cloud deck with flashes of lightning, while bits of cloud rise past it;
  - Cassini at Saturn: the dish with its low-gain antenna, the striped gold body, the fields and particles pallet, the RTGs, the thruster arms and the Huygens probe, slowly spinning in front of a ringed Saturn and its moons;
  - Huygens on Titan: the saucer-shaped probe with its spin vanes and its parachute lying on the ground, on an orange plain of ice pebbles under a thick haze with a faint Saturn;
  - Rosetta and Philae at a comet: the orbiter with its two long solar wings and dish above the dark two-lobed comet, Philae standing on the small lobe, gas jets shooting out and dust drifting by;
  - Perseverance on Mars: the rover with its six wheels, rocker-bogies, mast, arm with drill, hexagonal antenna and RTG, leaving wheel tracks on a red, rocky plain. Ingenuity takes off, flies, kicks up dust and lands every minute, and a dust devil wanders on the horizon;
  - Apollo on the Moon: the lunar module with its gold descent stage, engine bell, legs, windows, hatch, porch and thruster quads, and footprints leading to the flag, on a cratered gray plain with black shadows, under a black sky with the Earth;
  - Venera 13 on Venus: the lander with its landing ring, round body, saw-tooth drag plate, striped antenna, drill arm, color chart and lens cap, on cracked rock plates under a thick yellow-orange sky.
- Real time: Earth's day and night follow the real clock and season, the Moon shows today's phase, and the solar system planets sit where they really are today.
- Three skies for single and pair modes: the Milky Way, a glowing band with dust lanes and a bright core; a pink and teal emission nebula with dark dust; or plain stars. All are bent by every black hole, neutron star and wormhole.
- A single star lives out one of two real fates, taking turns:
  - planetary nebula: it swells into a red giant, then puffs off a glowing ring nebula, teal inside and red outside, around a tiny blue-white dwarf;
  - supernova: it swells, collapses, explodes in a flash, and leaves a newborn pulsar inside an expanding filament nebula.
- A single neutron star with Cosmic events on is a magnetar: its twisted magnetic loops glow brighter, then a giant flare cracks the crust, shakes the star, flashes and sends out a shockwave.
- Pair mode shows two objects orbiting each other, with light bent by every black hole and neutron star. Pick any combination.
- Pairs play out a cosmic event, then fade and start again:

  | Pair | Event |
  | --- | --- |
  | Two black holes | They spiral in, sending gravitational waves across a glowing spacetime sheet, then merge in a flash with a shockwave ring. The new black hole rings down and grows a disk. |
  | Black hole or neutron star and a star | A stream of gas pours from the star into the compact object. The star stretches, then breaks into a cloud of hot gas that swirls around, feeds the disk and partly escapes. A black hole then fires jets; a neutron star's pulsar beams blaze brighter. |
  | Black hole and Earth | The Earth stretches, then breaks into a cloud of rock, water and ice together with its Moon. The fragments follow real gravity: some heat up and fall into the disk, others are flung away, and the black hole fires jets. |
  | Black hole and a ringed planet | The planet and its rings stretch, then break into a cloud of gas and ice together with its three moons. The ring fragments keep circling, then swirl into the disk or fly away, and the black hole fires jets. |
  | Two neutron stars | They spiral in and merge: a gamma-ray-burst jet, a shockwave, and a kilonova cloud of fresh heavy elements that cools from blue to red around the new black hole. |
  | Black hole and neutron star | They spiral in, the neutron star is torn apart and swallowed, and the black hole fires jets. |
  | Two stars, or any other pair with a wormhole, a planet or Earth | A calm orbit. |

  Speed sets how fast orbits and events play. A black hole event takes about 2 minutes at 100 %. Turn off Cosmic events for calm scenes only.
- Moving the cursor turns the camera. The camera eases after it.
- Zoom in and out on the desktop by pinching with two fingers on a touchpad.
- Super+Ctrl+scroll zooms from anywhere, with the mouse wheel or two fingers on a touchpad. Plain scrolling on an empty desktop also zooms, but not while a desktop icons extension covers the wallpaper.
- The zoom is saved.
- Rendered once per frame and shared by the desktop, the overview and the workspace switcher.
- Pauses while a maximized or fullscreen window covers the monitor.
- Works with several monitors, each with its own view.
- The lock screen shows a still, unblurred view.

## Requirements

GNOME Shell 50.

## Install

```sh
git clone https://github.com/include5691/ascii_space_live_wallpapers.git
cd ascii_space_live_wallpapers
make install
```

Log out and back in, because Wayland cannot reload GNOME Shell in place. Then enable it:

```sh
gnome-extensions enable space-wallpaper@include5691.github.io
```

**Update:** `git pull && make install`, then log out and back in.

**Uninstall:**

```sh
gnome-extensions disable space-wallpaper@include5691.github.io
make uninstall
```

## Wallpaper Engine

The same wallpaper also runs in [Wallpaper Engine](https://www.wallpaperengine.io/) on Windows as a web wallpaper. It needs WebGL 2.

Build it with Node.js:

```sh
make wallpaper-engine
```

This writes `build/wallpaper-engine/`. Copy that folder to Windows. In Wallpaper Engine, open the editor, pick **Open wallpaper → Open from file** and choose its `project.json`. Publish it to the Workshop from the editor.

All settings below are in the wallpaper's properties, except:

- Frame rate comes from Wallpaper Engine's own FPS setting.
- Pausing behind windows uses Wallpaper Engine's playback rules.
- Wallpaper Engine does not pass the mouse wheel to wallpapers, so turn on **Drag to zoom** to zoom by dragging up or down with the left button held. It is off by default. **Drag zoom sensitivity** (0 – 400 %, default 100 %) sets how much one drag zooms. The zoom resets to the slider value on restart.
- Character size defaults to 2 for finer detail on non-HiDPI screens.
- There is no lock screen view.

## Settings

```sh
gnome-extensions prefs space-wallpaper@include5691.github.io
```

| Setting | Default | Range |
| --- | --- | --- |
| Mode | single | single, pair, deep sky, spacecraft |
| Black hole spin | 60 % | 0 – 99 |
| Object (single) | black hole | black hole, neutron star, star, wormhole, ringed planet, Earth, quasar, Dyson swarm, Crab Nebula |
| First object (pair) | black hole | black hole, neutron star, star, wormhole, ringed planet, Earth |
| Second object (pair) | black hole | black hole, neutron star, star, wormhole, ringed planet, Earth |
| Center (deep sky solar system) | Sun | Sun, black hole, neutron star, wormhole |
| Spacecraft | James Webb telescope | James Webb telescope, Hubble telescope, Starship in Earth orbit, Voyager, New Horizons at Pluto, Parker Solar Probe, Juno at Jupiter, Galileo probe in Jupiter, Cassini at Saturn, Huygens on Titan, Rosetta and Philae at a comet, Perseverance on Mars, Apollo on the Moon, Venera 13 on Venus |
| Object (deep sky) | spiral galaxy | spiral galaxy, galaxy collision, star cluster, Pillars of Creation, Big Bang, solar system birth, solar system |
| Planet names (solar system) | off | |
| Real time (Earth, solar system) | off | |
| Speed | 100 % | 0 – 400, orbits and cosmic events |
| Cosmic events | on | |
| Frame rate | 30 fps | 5 – 60 |
| Pause behind windows | on | |
| Follow cursor | on | |
| Sensitivity | 50 % | 0 – 200 |
| Smoothness | 40 % | 0 – 100 |
| Background | Milky Way | Milky Way, stars, nebula; single and pair modes only, deep sky objects, Mars, the Moon, Venus, Titan and inside Jupiter have their real sky |
| Character size | 3 | 1 – 8 |
| Disk rotation speed | 100 % | 0 – 400 |
| Camera height | 8° | -30 – 60 |
| Tilt | 9° | -45 – 45 |
| Zoom | 100 % | 25 – 400 |
| Brightness | 100 % | 25 – 400 |
| Doppler effect | 40 % | 0 – 100 |

## Performance

GPU time per frame on an Intel Arc B390 with a 3120×2080 screen and the default character size:

| Scene | Time |
| --- | --- |
| One object | 0.6 – 1.8 ms |
| A pair, including events | 0.8 – 2.0 ms |
| Solar system | 1.1 – 1.4 ms |

At 30 fps that is 2 – 6 % of the GPU. The Milky Way adds about 0.3 ms.

Deep sky mode also moves its stars on the CPU: about 3 ms per frame and monitor on a 1560×1040 screen with character size 1.

The shader is compiled only with the parts the current scene needs, so the first frame after login or after changing the scene compiles in 0.2 – 1 s instead of about 6 s. Mesa caches the result, so later logins with the same settings skip it.

## How it works

1. Each `Meta.BackgroundActor` gets a child actor that covers it.
2. The child shows a `Clutter.Content` shared by every background on the same monitor.
3. A timer marks the content dirty. On the next paint it renders two offscreen passes once.
4. The scene pass is built for the current scene: only the objects, effects and sky it uses are compiled in. It traces 2×2 light rays per character cell. Each ray is stepped through the bending of space around every black hole and neutron star, and the pass finds where it crosses a disk. The disks are colored with noise, heat and Doppler shift. A neutron star has a glowing surface and two pulsar beams along its tilted, spinning magnetic axis. A star's own light bending is too small to see, so rays pass it straight until they hit its surface.
5. In deep sky mode, the CPU moves the stars, projects them onto the character grid and uploads their light as a small texture that the scene pass adds.
6. The ASCII pass picks a character for each cell by brightness and draws it from a 5×7 bitmap font, in the cell's color.
7. Each background draws the result, with the rounded corners the overview uses.
8. While the screen is locked, the timer stops and the camera resets to the default view. The lock screen blur is turned off.

## Development

| File | Purpose |
| --- | --- |
| `extension.js` | Hooks into backgrounds, timer, settings, window cover check, lock screen |
| `renderer.js` | Cogl offscreen passes and the background view |
| `frame.js` | Per-frame shader uniforms, camera and cursor easing, planet labels, galaxy star splatting |
| `options.js` | Settings to render options |
| `choices.js` | Choices shown in the settings |
| `events.js` | Object layout, orbits, lighting, pair events, the star life cycles and the magnetar |
| `galaxy.js` | Spiral galaxy, galaxy collision, star cluster and Pillars of Creation particles |
| `cosmos.js` | Big Bang timeline, first stars, cosmic web and the forming galaxy |
| `birth.js` | Solar system birth timeline, collapsing cloud, disk, planet growth and the Moon-forming impact |
| `debris.js` | Tidal disruption fragments that orbit, heat up, feed the disk or escape |
| `sky.js` | Sun, Moon and planet positions for real time |
| `shader.js` | Scene and ASCII GLSL shaders |
| `textures/earth.png` | 256×128 land mask of the Earth |
| `textures/pillars.png` | Pillars of Creation colors, thickness and haze from the Hubble photo |
| `prefs.js` | Preferences window |
| `schemas/` | GSettings schema |
| `wallpaper-engine/` | Wallpaper Engine page, WebGL 2 renderer, properties and `project.json` generator |

Build a zip for extensions.gnome.org with `make pack`. Build the Wallpaper Engine folder with `make wallpaper-engine`.

Watch the logs:

```sh
journalctl -f -o cat /usr/bin/gnome-shell
```

## Credits

The Earth's coastlines come from [Natural Earth](https://www.naturalearthdata.com/) 1:110m land, which is in the public domain.

The Pillars of Creation come from the 2014 Hubble photo [heic1501a](https://esahubble.org/images/heic1501a/) by NASA, ESA/Hubble and the Hubble Heritage Team, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## License

[GPL-2.0-or-later](LICENSE)
