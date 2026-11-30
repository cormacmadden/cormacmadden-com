# McLaren F1 interior specs: shot list and render checklist

For the draft page `src/content/projects/mclaren-f1-interior-specs.mdx` (preview: http://minipc-docker:4321/work/mclaren-f1-interior-specs/).
Jack at McLaren asked for "high quality material showcases, e.g. interior renders of different specs". Everything here serves that.

## Day 1: specs and cameras

1. **Three specs as material instance sets** on the same masters (working names: Papaya, Black, Beige). Change names and colours freely.
   For each, decide: main leather, secondary (suede or leather), stitching colour, trim (carbon, paint or metal), carpet.
   Set them up as a Variant Manager set (or a Level Variant Set) so one click swaps a whole spec.
2. **Four cameras**, locked, as CineCameraActors, so every spec is shot from exactly the same place:
   - **A. Wide cockpit**: the central seat from behind or above, the full width of the cabin. This is the hero and the wide shot. 2560 x 1440 or wider.
   - **B. Seat detail**: close on the driver's seat, where the stitching and leather grain read.
   - **C. Steering wheel**: suede rim, the badge, switchgear, the gauges behind it.
   - **D. Door card or passenger seat**: a second surface where the trim material shows.
   On the page A and D run full width and B and C sit side by side, so frame A and D landscape (16:9 or wider).
   Use a long lens (50–85 mm) for B and C; it flattens nicely and hides model shortcuts.
3. **Lighting**: one setup for all specs. A soft HDRI plus one key area light through the windscreen works well for interiors.

## Day 1 overnight: renders

- **Stills**: 4 cameras x 3 specs = 12 path-traced stills. EXR (32-bit), same exposure for all, grade in Photoshop with one shared adjustment layer set so the specs stay comparable.
- **Light sweep** (one sequence, camera B or C): keep the camera fixed and rotate the HDRI (or the key light) about 60–90° over **24 frames**. Path-trace it in Movie Render Queue. Same grade on every frame (batch action in Photoshop).
  If the path tracer is too slow, render the sweep with the real-time renderer (Lumen or hardware ray tracing) instead; say which on the page.

## Day 2: material breakdown

Screenshots (PNG, full resolution, crop to the relevant part of the graph, no editor clutter):
- Leather: the instance parameters for each spec side by side, plus the grain normal.
- Suede: the part of the graph that gives the sheen.
- Carbon: the weave and the clear coat.
- Stitching: however it's done (decal, mesh or texture).
- The Variant Manager set, to show a spec is one switch.

Then a sentence or two per material on **what you changed from the Automotive Materials pack** (this matters: the page credits the pack, and the write-up should show your part).

## Sending them over

From the laptop, into the server's gitignored `incoming/` folder:

```
scp -r renders/ minipc-docker:/srv/projects/cormacmadden-com/incoming/mclaren-interior/
```

Name stills `<camera>-<spec>.png|jpg|tif` (e.g. `A-papaya.jpg`), sweep frames `sweep-00.jpg` … `sweep-23.jpg`, and screenshots by material (`graph-leather.png`). I'll resize, wire them in, and replace the placeholders.
