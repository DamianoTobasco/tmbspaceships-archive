# TMBSPACESHIPS Archive

A searchable archive of 1,641 public posts by [@TMBSPACESHIPS](https://x.com/TMBSPACESHIPS) (Electric Propulsive Spacecraft Systems), collected through the public X API. Every post links to its original on X.

**Live site:** https://damianotobasco.github.io/tmbspaceships-archive/

Static HTML/CSS/JS, no build step or dependencies. Search runs in the browser.

## Model viewer

The [TMB collection](https://damianotobasco.github.io/tmbspaceships-archive/?viz=3d) and [Pais collection](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?viz=3d) each contain five models. Drag to orbit, use Shift-drag to pan, and pinch or use the zoom buttons for a close-up. Enable **Labels** to inspect individual parts, or open the current animation step to read the proposed sequence. **Blueprint** opens the corresponding animated schematic. The URL keeps the chosen exhibit and viewing mode.

The first four TMB reconstructions follow drawings in archive posts 0566, 0712, 0403 and 1474. The fusion drive is based on the archive’s own illustration. The Pais collection follows the patent drawings and reference numbers in the accompanying patent library. All models interpret conceptual sources. Relative positions follow the drawings where possible. Unspecified dimensions, finishes and fittings are illustrative, and the animations do not establish physical performance.

The WebGL renderer in `assets/pais3d.js` uses signed distance fields defined in `assets/p3d-*.js`. Thumbnails and stills in `assets/models/` are rendered from these scenes. Browsers without WebGL can display the stills and switch to the animated schematics. No external 3D assets or rendering services are required.
