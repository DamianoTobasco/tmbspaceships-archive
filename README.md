# TMBSPACESHIPS Archive

A searchable archive of 1,641 public posts by [@TMBSPACESHIPS](https://x.com/TMBSPACESHIPS) (Electric Propulsive Spacecraft Systems), collected through the public X API. Every post links to its original on X.

**Live site:** https://damianotobasco.github.io/tmbspaceships-archive/

Static HTML/CSS/JS, no build step or dependencies. Search runs in the browser.

## Model viewer

The [TMB collection](https://damianotobasco.github.io/tmbspaceships-archive/?viz=3d), [Pais collection](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?viz=3d) and [Advanced Physics collection](https://damianotobasco.github.io/tmbspaceships-archive/advanced.html) contain 5, 5 and 11 models respectively. Drag to orbit, use Shift-drag to pan, and pinch or use the zoom buttons for a close-up. Enable **Labels** to inspect individual parts, or open the current animation step to read the proposed sequence. **Blueprint** opens the corresponding animated schematic. The URL keeps the chosen exhibit and viewing mode.

With **Labels** on, use the arrows beneath a model to move through groups. The menu between the arrows lists every group and individual component. Select a name to focus on its location, read its description and explore related parts. Copy the URL to share the selected part, such as the [filament heater](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&keep=on&part=9b) or [wire feed](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&keep=on&part=9c).

In [**Exploded** view](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=exploded&spread=100), drag **Separation** from 0% to 100% to see how the assemblies fit together. Select a group, then a part to inspect it in the assembled model. The 114 groups across the collection and their travel distances are illustrative. The drawings leave the disassembly sequence unspecified.

Use **Compare** to [inspect the filament heater beside the original sketch](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=compare&section=inlet&part=9b&keep=on). Selecting a part zooms to the corresponding area of the four available TMB sketches. The Fusion Drive uses the archive illustration. On a Pais or Advanced Physics model, use the sheet menu to choose a patent drawing. You can pan and zoom the drawing independently.

Choose **Static view** in the section menu to browse parts using a still image. This view opens automatically when WebGL is unavailable. Shared part links still open the corresponding description.

Select **Keep on** in a 3D viewer to watch the fully active model continuously. Pause and play still work. Toggle **Keep on** again to resume the original sequence, or choose a step to go straight to it. The main viewer keeps the setting when you change models or share the URL. [Watch the pump in continuous operation](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&keep=on).

The first four TMB reconstructions follow drawings in archive posts 0566, 0712, 0403 and 1474. The fusion drive is based on the archive’s own illustration. The Pais collection follows the patent drawings and reference numbers in the accompanying patent library. All models interpret conceptual sources. Relative positions follow the drawings where possible. Unspecified dimensions, finishes and fittings are illustrative, and the animations do not establish physical performance.

The WebGL renderer in `assets/pais3d.js` uses signed distance fields defined in `assets/p3d-*.js`. Thumbnails and stills in `assets/models/` are rendered from these scenes. Browsers without WebGL can display the stills and switch to the animated schematics. No external 3D assets or rendering services are required.

Run `node --test tests/*.test.cjs` after editing a scene. The motion tests sample a full cycle and continuous playback, including moving labels. In a WebGL browser, check the opening view, each section and the transition from a paused frame to **Keep on**. The **Plasma Modulator** opens in **Diaphragm cut** and the **Fusion Drive** in **Quarter cut** to expose their inlets.

## Advanced Physics

[Start with the Direct Fusion Drive](https://damianotobasco.github.io/tmbspaceships-archive/advanced.html?exhibit=cohen&keep=on). The eleven designs include six US patent grants, one international application and four research studies. Use the arrows beside the model strip or the arrow keys on a selected tab to browse. The current model, view and playback mode are shareable.

- **Fusion and propulsion** covers Cohen, Thomas and Paluszek’s Princeton drive, the field-reversed chamber of Rostoker and colleagues, Slough’s pulsed thruster and McGuire’s compact fusion reactor.
- **Vacuum and optical experiments** includes the White, Vera, Han, Bruccoleri and MacArthur pillar array, Davis and Puthoff’s squeezed-light proposal, Rueda and Haisch’s cavity test, White’s power cell and the Haisch–Moddel vacuum loop.
- **Gravity and spacecraft** includes the Volfson craft and the Tajmar–de Matos generator.

In **Compare**, selecting a component opens the associated sheet. Patents include local scans, text, claims and PDFs. The Tajmar–de Matos application includes Google Patents’ machine translation. Consult the German original for the exact wording and equations.

The study diagrams, part IDs and reading notes are archive interpretations. Follow **Source page** to see the original publication online. The [manifest](advanced/MANIFEST.txt) records image sources and checksums. The [research links](https://damianotobasco.github.io/tmbspaceships-archive/advanced.html#researchers) provide context for the studies. Each model has a separate illustrated guide and research notes identifying measurements and open questions.

## Engineering reference

**Find a part** searches all 533 entries across all three collections by name, identifier or material, including suggested materials. Open a match in the viewer or read its engineering entry.

In **Engineering details**, open [**Research & evidence**](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&details=research) for established physics, related experiments, the design's conjecture and the evidence needed to assess it. Choose **Guide PDF** to download an illustrated reference for the current design. The [pump guide](engineering/tmb-pump.pdf) includes labeled views and links back to the online component records.

Open **Engineering details** under a model title, or choose **Compare materials** or **Materials & evidence** from a 3D label. The reference covers 226 entries across 21 designs. Search within a design or filter by the evidence for a material or working medium. Each entry describes the intended role, a source location and what is uncertain. **Show in 3D** opens the relevant section and selects the matching label.

The 226 entries have 307 additional callouts across the 21 models. Lettered suffixes such as **9b** belong to this archive. **Source detail** identifies a feature described or drawn in the source. **Model interpretation** identifies a choice made during reconstruction. **Illustrated effect** marks a visual explanation of a proposed process. Search for these details by name or ID. They are listed under their parent entry and included in its CSV row.

Choose **Suggestions** in the parts filter to find entries where the source leaves a material unspecified. Each of the 108 entries compares two candidates, explains why they might suit a particular role and identifies a limitation. The [pump piston](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&details=5) compares two alloys. The [drive support](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?exhibit=hfgw&details=600) distinguishes a load-bearing beam from an experimental vibration-control insert. Links on each candidate document properties or research in other settings. Suitability in the illustrated designs remains unverified.

TMB entries use the archive’s own label numbers. The first four designs link to the original drawing and post. The fusion drive links to the archive illustration. Pais entries use the document’s reference marks, including the two voltage symbols on the superconductor diagram. **Read passage** opens the relevant paragraph in the archived description. The original figures and claims are available separately.

**Export CSV** saves all entries for a design, including their scope and source links. The records distinguish named materials, examples, unspecified details and non-material features. For instance, the [pump screen entry](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&details=3) names the alloy family and identifies the missing grade. The [outer wall entry](https://damianotobasco.github.io/tmbspaceships-archive/pais.html?exhibit=craft&details=100) lists alternatives in the filing.

**What’s missing for fabrication** covers design-specific gaps in geometry, interfaces and performance evidence. The reference has no fabrication scale or validated operating limits. Material mentions can refer to a coating or coolant alone. No entry establishes a build specification or verifies a proposed effect.

Named callouts live in `assets/component-data.js`. Their positions use the same local coordinates as each scene. The component tests check group membership, source status, moving anchors and links to the main register.

The source entries in `assets/engineering-data.js` and editorial suggestions in `assets/material-ideas.js` share the same scene IDs and part numbers. The CSV keeps the evidence fields separate from each suggestion, rationale, limitation and property link. Run `node --test tests/engineering.test.cjs` to check coverage, source references, crop bounds and patent passage links after editing the data.

### Regenerating the stills and guides

Serve the repository root with `python3 -m http.server 8392 --bind 127.0.0.1`. The export tools use Chrome, Node and Playwright. The PDF builder also uses Python 3.10+ with `reportlab`, `pillow`, `pypdf` and `fonttools[woff]`. From a second terminal in the repository root, run `node tools/render-assemblies.cjs` for the static views and `python3 tools/build-references.py` for the guides. For Advanced Physics, run `MODEL_PAGE=advanced.html node tools/render-assemblies.cjs` and `GUIDE_PAGE=advanced.html python3 tools/build-references.py`. Run `node --test tests/*.test.cjs` to check the new files.

## Reading the ion pump drawing

Choose [Inlet detail](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&section=inlet&keep=on) in the section menu to watch the feed in close-up. Labels appear automatically for the chamber inlet, filament heater, wire feed, solenoid vent, reservoir and magnetron. Cyan tracers move from the reservoir into the heater. Amber tracers rise through the inlet toward the blue discharge. The drawing describes small replenishments every 10–20 hours. For visibility, the animation repeats that process in seconds. The colors and paths illustrate the proposal. The violet motion inside the hollow rod reverses with each piston stroke to illustrate the airflow arrows.

Open the [side section](https://damianotobasco.github.io/tmbspaceships-archive/?exhibit=pump&viz=3d&section=side) for a view without perspective. The **Blueprint** tab displays a redrawn schematic. **Original sketch** opens the [archived drawing](media/1863076717251719301_01.jpg). Dragging the side section switches back to free rotation in half section.

The [original post](https://x.com/TMBSPACESHIPS/status/1863076717251719301) shows a row of 18 screen outlines with alternating contacts between two orange circles. The [later description](https://x.com/TMBSPACESHIPS/status/1871980825434292643) discusses flat collecting plates and repeats the same side view. We read the screens as discs across the tube. The two orange circles are drawn face-on here. Their exact shape, orientation in depth and mounting are open to interpretation. Arc paths, instrument traces, mesh pattern, winding geometry and animation timing are illustrative.
