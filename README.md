# TMBSPACESHIPS Archive

A searchable archive of 1,641 public posts by [@TMBSPACESHIPS](https://x.com/TMBSPACESHIPS) (Electric Propulsive Spacecraft Systems), collected through the public X API. Every post links to its original on X.

**Live site:** https://damianotobasco.github.io/tmbspaceships-archive/

Static HTML/CSS/JS, no build step or dependencies. Search runs in the browser.

## Model viewer

The [TMB collection](https://damianotobasco.github.io/tmbspaceships-archive/?viz=3d) and [Pais collection](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?viz=3d) each contain five models. Drag to orbit, use Shift-drag to pan, and pinch or use the zoom buttons for a close-up. Enable **Labels** to inspect individual parts, or open the current animation step to read the proposed sequence. **Blueprint** opens the corresponding animated schematic. The URL keeps the chosen exhibit and viewing mode.

With **Labels** on, use the arrows beneath a model to move through groups. The menu between the arrows lists every group and individual component. Select a name to focus on its location, read its description and explore related parts. Copy the URL to share the selected part, such as the [filament heater](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&keep=on&part=9b) or [wire feed](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&keep=on&part=9c).

Select **Keep on** in a 3D viewer to watch the fully active model continuously. Pause and play still work. Toggle **Keep on** again to resume the original sequence, or choose a step to go straight to it. The main viewer keeps the setting when you change models or share the URL. [Watch the pump in continuous operation](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&keep=on).

The first four TMB reconstructions follow drawings in archive posts 0566, 0712, 0403 and 1474. The fusion drive is based on the archive’s own illustration. The Pais collection follows the patent drawings and reference numbers in the accompanying patent library. All models interpret conceptual sources. Relative positions follow the drawings where possible. Unspecified dimensions, finishes and fittings are illustrative, and the animations do not establish physical performance.

The WebGL renderer in `assets/pais3d.js` uses signed distance fields defined in `assets/p3d-*.js`. Thumbnails and stills in `assets/models/` are rendered from these scenes. Browsers without WebGL can display the stills and switch to the animated schematics. No external 3D assets or rendering services are required.

Run `node --test tests/*.test.cjs` after editing a scene. The motion tests sample a full cycle and continuous playback, including moving labels. In a WebGL browser, check the opening view, each section and the transition from a paused frame to **Keep on**. The **Plasma Modulator** opens in **Diaphragm cut** and the **Fusion Drive** in **Quarter cut** to expose their inlets.

## Engineering reference

Open **Engineering details** under a model title, or choose **Compare materials** or **Materials & evidence** from a 3D label. The reference covers 97 entries across ten designs. Search within a design or filter by the evidence for a material or working medium. Each entry describes the intended role, a source location and what is uncertain. **Show in 3D** opens the relevant section and selects the matching label.

The 97 entries have 121 additional callouts across the ten models. Lettered suffixes such as **9b** belong to this archive. **Source detail** identifies a feature described or drawn in the source. **Model interpretation** identifies a choice made during reconstruction. **Illustrated effect** marks a visual explanation of a proposed process. Search for these details by name or ID. They are listed under their parent entry and included in its CSV row.

Choose **Suggestions** in the parts filter to find entries where the source leaves a material unspecified. Each of the 54 entries compares two candidates, explains why they might suit a particular role and identifies a limitation. The [pump piston](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&details=5) compares two alloys. The [drive support](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?exhibit=hfgw&details=600) distinguishes a load-bearing beam from an experimental vibration-control insert. Links on each candidate document properties or research in other settings. Suitability in the illustrated designs remains unverified.

TMB entries use the archive’s own label numbers. The first four designs link to the original drawing and post. The fusion drive links to the archive illustration. Pais entries use the document’s reference marks, including the two voltage symbols on the superconductor diagram. **Read passage** opens the relevant paragraph in the archived description. The original figures and claims are available separately.

**Export CSV** saves all entries for a design, including their scope and source links. The records distinguish named materials, examples, unspecified details and non-material features. For instance, the [pump screen entry](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&details=3) names the alloy family and identifies the missing grade. The [outer wall entry](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?exhibit=craft&details=100) lists alternatives in the filing.

**What’s missing for fabrication** covers design-specific gaps in geometry, interfaces and performance evidence. The reference has no fabrication scale or validated operating limits. Material mentions can refer to a coating or coolant alone. No entry establishes a build specification or verifies a proposed effect.

Named callouts live in `assets/component-data.js`. Their positions use the same local coordinates as each scene. The component tests check group membership, source status, moving anchors and links to the main register.

The source entries in `assets/engineering-data.js` and editorial suggestions in `assets/material-ideas.js` share the same scene IDs and part numbers. The CSV keeps the evidence fields separate from each suggestion, rationale, limitation and property link. Run `node --test tests/engineering.test.cjs` to check coverage, source references, crop bounds and patent passage links after editing the data.

## Reading the ion pump drawing

Choose [Inlet detail](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&section=inlet&keep=on) in the section menu to watch the feed in close-up. Labels appear automatically for the chamber inlet, filament heater, wire feed, solenoid vent, reservoir and magnetron. Cyan tracers move from the reservoir into the heater. Amber tracers rise through the inlet toward the blue discharge. The drawing describes small replenishments every 10–20 hours. For visibility, the animation repeats that process in seconds. The colors and paths illustrate the proposal. The violet motion inside the hollow rod reverses with each piston stroke to illustrate the airflow arrows.

Open the [side section](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&section=side) for a view without perspective. The **Blueprint** tab displays a redrawn schematic. **Original sketch** opens the [archived drawing](media/1863076717251719301_01.jpg). Dragging the side section switches back to free rotation in half section.

The [original post](https://x.com/TMBSPACESHIPS/status/1863076717251719301) shows a row of 18 screen outlines with alternating contacts between two orange circles. The [later description](https://x.com/TMBSPACESHIPS/status/1871980825434292643) discusses flat collecting plates and repeats the same side view. We read the screens as discs across the tube. The two orange circles are drawn face-on here. Their exact shape, orientation in depth and mounting are open to interpretation. Arc paths, instrument traces, mesh pattern, winding geometry and animation timing are illustrative.
