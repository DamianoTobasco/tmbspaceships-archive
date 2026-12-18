/* Keyed by scene ID and part number. Crop coordinates use a 1250 px wide source drawing.
 * Paragraph indices point into the archived PAIS[document].description array, including headings. */
window.EngineeringNotes = {
  "craft": {
    "overview": "Pais proposes a hull with two walls. Microwave emitters would excite the cavity between them and vibrate the outer wall. The patent links that motion to a hypothetical change in the craft’s inertia.",
    "reading": "Figure 2 shows the cavity wrapping both ends of the craft. The model assumes a circular cross section. The patent also mentions a triangular hull. This view alone cannot establish the hull’s depth.",
    "gaps": [
      "Dimensioned sections through the hull, cavity and rotating tips, with tolerances for the wall spacing.",
      "A selected wall material, with the corresponding thermal design and power budget.",
      "Controlled measurements of any change in inertia or thrust, with uncertainties and independent replication."
    ],
    "parts": {
      "25": {
        "basis": "unknown",
        "material": "No separate tip material specified",
        "role": "The patent describes a conical nose that can turn about axis 26.",
        "limit": "The dashed line marks an axis. The drawing gives no bearing assembly or joint detail for the rotating section.",
        "source": "Fig. 2 · ref. 25 · ¶0039",
        "paragraph": 43
      },
      "55": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The crew compartment shares a shielded enclosure with the cargo bay inside the cavity shroud.",
        "limit": "The rectangle identifies the occupied space but gives no cabin dimensions or life-support layout.",
        "source": "Fig. 2 · ref. 55 · ¶0038",
        "paragraph": 42
      },
      "56": {
        "basis": "unknown",
        "material": "Power source unspecified",
        "role": "A separate shielded compartment houses the proposed power plant for the craft’s systems.",
        "limit": "The drawing shows a block with no internal design. It does not identify a particular reactor or generator.",
        "source": "Fig. 2 · ref. 56 · ¶0038",
        "paragraph": 42
      },
      "57": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The small inset at the lower left of the crew compartment marks a space for cargo.",
        "limit": "The figure gives no payload rating, attachment points or access route.",
        "source": "Fig. 2 · ref. 57 · ¶0038",
        "paragraph": 42
      },
      "58": {
        "basis": "unknown",
        "material": "Shield material unspecified",
        "role": "Two enclosures are intended to shield the power plant and the crew and cargo space from electromagnetic fields.",
        "limit": "The model depicts mesh. The source gives neither a mesh pattern nor a shielding performance measurement.",
        "source": "Fig. 2 · ref. 58 · ¶0038",
        "paragraph": 42
      },
      "60": {
        "basis": "effect",
        "material": "Hypothetical vacuum polarization",
        "role": "The wavy contour outside the hull represents the effect Pais associates with changes in inertia.",
        "limit": "The contour and animated halo do not give a measured field boundary or establish a change in mass.",
        "source": "Fig. 2 · ref. 60 · ¶0044",
        "paragraph": 48
      },
      "100": {
        "basis": "option",
        "material": "Aluminum, copper, yttrium barium copper oxide or niobium",
        "role": "The outer wall forms the exposed skin of the cavity and would vibrate under microwave excitation.",
        "limit": "The patent describes cryogenic cooling for the two superconducting options. The patent leaves the final material and thickness open.",
        "source": "Fig. 2 · ref. 100 · ¶0042",
        "paragraph": 46
      },
      "150": {
        "basis": "option",
        "material": "Noble gas, with xenon as an example",
        "role": "The gap between walls 100 and 200 holds gas that Pais proposes could become plasma.",
        "limit": "Claim 2 specifies a noble gas. The choice of xenon in the model comes from an example in the description.",
        "source": "Fig. 2 · ref. 150 · ¶0038",
        "paragraph": 42
      },
      "200": {
        "basis": "unknown",
        "material": "Insulation material unspecified",
        "role": "The inner wall separates the cavity from the compartments and is intended to remain still as the outer skin vibrates.",
        "limit": "The text calls for electrical insulation but gives no material, thickness or mechanical isolation detail.",
        "source": "Fig. 2 · ref. 200 · ¶0039",
        "paragraph": 43
      },
      "300": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The emitters at the tips would send electromagnetic waves through the cavity surrounding the craft.",
        "limit": "The drawing locates emitters at both ends. The number and spacing around each tip come from the reconstruction.",
        "source": "Fig. 2 · ref. 300 · ¶0041",
        "paragraph": 45
      }
    }
  },
  "fusion": {
    "overview": "Four charged cones face one another across a vacuum chamber. Pais proposes that their rotation could generate fields strong enough to compress, heat and confine a plasma. The application predicts an energy gain without reporting a measured power balance.",
    "reading": "Figure 1 shows grids and a coil in the upper cone. The model borrows their spacing from Figure 3, which depicts a different cone with a flat tip.",
    "gaps": [
      "Dimensioned sections showing duct walls, shaft seals, rotor clearances and structural limits.",
      "A complete heat removal and containment design with independent safety review.",
      "Measured field strength, plasma confinement time and total energy input and output for the same test."
    ],
    "parts": {
      "75": {
        "basis": "effect",
        "material": "Ionized gas",
        "role": "The central region represents the plasma that the proposed fields would compress and heat.",
        "limit": "The filing prefers deuterium among several fuels. The glow gives no measure of temperature or fusion output.",
        "source": "Fig. 1 · ref. 75 · claim 2 and fuel discussion",
        "paragraph": 17
      },
      "100": {
        "basis": "unknown",
        "material": "Duct material not specified",
        "role": "Four arms enclose the vacuum chamber and place the two opposing pairs of cones around its center.",
        "limit": "The filing names materials for optional external shielding but leaves the duct wall material open.",
        "source": "Fig. 1 · ref. 100 · claim 2",
        "paragraph": 17
      },
      "110": {
        "basis": "effect",
        "material": "Evacuated space",
        "role": "This volume inside the duct surrounds the cones and the proposed plasma core.",
        "limit": "The application gives a target pressure but no measurements of chamber pressure over time.",
        "source": "Fig. 1 · ref. 110 · claim 2",
        "paragraph": 17
      },
      "115": {
        "basis": "option",
        "material": "Embedded film such as lead zirconate titanate (PZT)",
        "role": "Pais proposes vibrating the charged inner wall to reduce contact between the plasma and the duct.",
        "limit": "The film is one proposed way to vibrate the wall. Its coverage and attachment are unspecified.",
        "source": "Fig. 1 · ref. 115 · wall vibration discussion",
        "paragraph": 34
      },
      "116": {
        "basis": "unknown",
        "material": "Wall material not specified",
        "role": "The outer wall would transfer heat to exchangers connected to a thermoelectric generator.",
        "limit": "The text mentions water or polyalphaolefin as possible coolants. The drawing omits the exchangers.",
        "source": "Fig. 1 · ref. 116 · heat recovery discussion",
        "paragraph": 35
      },
      "200": {
        "basis": "option",
        "material": "Tungsten-based material",
        "role": "The two pairs of rotating cones would direct magnetic flux toward the chamber center.",
        "limit": "The text mentions tungsten nitride and several possible insulating liners without defining a finished material stack.",
        "source": "Fig. 1 · ref. 200 · claim 2 and fusor description",
        "paragraph": 22
      },
      "201": {
        "basis": "unknown",
        "material": "No separate tip material specified",
        "role": "The curved tip forms the end of each cone nearest the plasma.",
        "limit": "Figure 1 leaves the radius open. Figure 3 shows a flat end on a different design.",
        "source": "Fig. 1 · ref. 201 · claim 2",
        "paragraph": 20
      },
      "202": {
        "basis": "unknown",
        "material": "Grid material not specified",
        "role": "The optional grids would ionize the gas and accelerate charged particles toward the center.",
        "limit": "Claim 5 specifies the grid and coil arrangement for the flat-ended version. The curved version allows these parts as options.",
        "source": "Figs. 1 and 3 · ref. 202 · claims 4–5",
        "paragraph": 21
      },
      "203": {
        "basis": "unknown",
        "material": "Conductor material not specified",
        "role": "The coil between the grids would guide electrons with its magnetic field.",
        "limit": "The drawing shows the coil position without a winding specification or measured field map.",
        "source": "Figs. 1 and 3 · ref. 203 · claim 5",
        "paragraph": 22
      },
      "205": {
        "basis": "effect",
        "material": "Openings in the cone",
        "role": "The openings connect the interior of the cone to the chamber so that gas can pass through.",
        "limit": "The sketch gives no hole dimensions. Figure 3 labels openings on the alternate cone as 235.",
        "source": "Fig. 1 · ref. 205 · claim 2",
        "paragraph": 20
      },
      "210": {
        "basis": "unknown",
        "material": "No separate surface layer specified",
        "role": "The outside of each cone carries the charge that Pais associates with field generation during rotation.",
        "limit": "The drawing marks a surface. It gives no coating specification or measured charge distribution.",
        "source": "Fig. 1 · ref. 210 · claim 2",
        "paragraph": 17
      },
      "220": {
        "basis": "unknown",
        "material": "Shaft material not specified",
        "role": "Each hollow shaft links a cone to its drive and doubles as a gas passage.",
        "limit": "The application omits the motor and reservoir from the drawing and gives no rotating seal detail.",
        "source": "Fig. 1 · ref. 220 · claim 3",
        "paragraph": 22
      }
    }
  },
  "heem": {
    "overview": "The spherical design places the power source, drive and charging equipment inside a rotating shell. Pais proposes that spinning and vibrating its charged surface would produce an exceptionally intense electromagnetic field.",
    "reading": "Figure 1 shows a side section through the equipment. Figure 2 reveals that the horizontal member has four arms. The surface tiles and glowing field in the model are illustrative.",
    "gaps": [
      "A dimensioned assembly with mass properties, bearing loads and a structural vibration analysis.",
      "A consistent power conversion diagram and an account of where the waste heat goes.",
      "Calibrated measurements of field strength and energy output compared with input power."
    ],
    "parts": {
      "100": {
        "basis": "option",
        "material": "Aluminum matrix, epoxy–ceramic composite and PZT",
        "role": "The shell carries charge and contains piezoelectric modules intended to turn electrical excitation into vibration.",
        "limit": "Claim 1 specifies a class of ferroelectric ceramics. The description favors lead zirconate titanate (PZT) and gives no tile layout.",
        "source": "Fig. 1 · ref. 100 · ¶0022",
        "paragraph": 26
      },
      "101": {
        "basis": "unknown",
        "material": "Insulation material unspecified",
        "role": "The central support carries the internal equipment and connects to the shell through bearings 102.",
        "limit": "The patent describes an insulated support. Its tubular shape, wall thickness and fittings come from the model.",
        "source": "Fig. 1 · ref. 101 · ¶0036",
        "paragraph": 40
      },
      "102": {
        "basis": "unknown",
        "material": "Bearing materials unspecified",
        "role": "The bearings connect the equipment support to the shell at the rotation axis.",
        "limit": "The figures show the bearing location but give no bearing type, fit or load rating.",
        "source": "Fig. 2 · ref. 102 · ¶0024",
        "paragraph": 28
      },
      "103": {
        "basis": "option",
        "material": "Carbon nanotube network or graphite–epoxy composite",
        "role": "Four arms transfer torque from the motor to the inside of the shell.",
        "limit": "The patent calls for electrical isolation. It gives no measured resistance or mechanical data for either proposed composite.",
        "source": "Fig. 2 · ref. 103 · ¶0024",
        "paragraph": 28
      },
      "200": {
        "basis": "option",
        "material": "Metal pellets or plates with nylon links",
        "role": "The two generators would use moving chains to transport charge to the shell.",
        "limit": "Nylon appears in the Pelletron example. Claim 3 specifies two generators without requiring that chain design.",
        "source": "Fig. 1 · ref. 200 · ¶0037",
        "paragraph": 41
      },
      "300": {
        "basis": "option",
        "material": "Helium coolant in the reactor example",
        "role": "The annular reactor in the space concept would supply heat to the generator below it.",
        "limit": "Claim 1 leaves the type of power plant open. The text mentions cooling and recirculation, which the drawing omits.",
        "source": "Fig. 1 · ref. 300 · ¶0038",
        "paragraph": 42
      },
      "400": {
        "basis": "unknown",
        "material": "Converter materials unspecified",
        "role": "The generator would convert reactor heat into electricity for the motor and other electrical loads.",
        "limit": "Claim 1 calls this unit thermoelectric, while the description also mentions a turbine and shaft. The section does not resolve the conversion method.",
        "source": "Fig. 1 · ref. 400 · ¶0038",
        "paragraph": 42
      },
      "500": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The motor would transmit torque through its shaft to the four arms of frame 103.",
        "limit": "The patent gives no dimensioned shaft coupling or motor performance curve.",
        "source": "Fig. 1 · ref. 500 · ¶0039",
        "paragraph": 43
      }
    }
  },
  "hfgw": {
    "overview": "Pais proposes two sources of electromagnetic fields, a vibrating shell and a pair of rotating acoustic cavities. The patent hypothesizes that their fields could interact to generate gravitational waves.",
    "reading": "Figure 1 shows the shell and both cavities. Figure 2 shows another placement of sound generators on a single wedge. The animation chooses the first layout and illustrates the proposed waves without measuring them.",
    "gaps": [
      "A dimensioned view showing cavity depth, axis spacing and clearance throughout rotation.",
      "A complete electrical diagram, including connections to moving parts and evidence for the proposed wire performance.",
      "Independent measurements distinguishing gravitational radiation from electromagnetic interference and mechanical vibration."
    ],
    "parts": {
      "100": {
        "basis": "option",
        "material": "Ceramic–metal composite, with xenon as a possible fill",
        "role": "The enclosure holds the gas around the rotating cavities and supports the microwave emitters at opposite ends.",
        "limit": "The description suggests a ceramic–metal composite. Claim 4 specifies xenon for the shell, while claim 1 leaves the gas open.",
        "source": "Fig. 1 · ref. 100 · ¶0041",
        "paragraph": 45
      },
      "105": {
        "basis": "unknown",
        "material": "No separate outer coating specified",
        "role": "The patent assigns the first electromagnetic field to this charged surface, which the microwave emitters would set in motion.",
        "limit": "The animated ripples illustrate the proposed vibration. The filing gives no measured displacement across the shell.",
        "source": "Fig. 1 · ref. 105 · ¶0027",
        "paragraph": 31
      },
      "106": {
        "basis": "unknown",
        "material": "No separate lining specified",
        "role": "The inner surface forms the boundary of the gas space around the cavities and the central support.",
        "limit": "The two outlines in the figure mark faces of the same shell. Their separation gives no specified wall thickness.",
        "source": "Fig. 1 · ref. 106 · ¶0027",
        "paragraph": 31
      },
      "200": {
        "basis": "unknown",
        "material": "Transducer materials unspecified",
        "role": "Sound generators mounted on the wedges would excite the gas inside each cavity.",
        "limit": "Figures 1 and 2 show different mounting positions. The text permits multiple layouts and gives no transducer specification.",
        "source": "Fig. 2 · ref. 200 · ¶0029",
        "paragraph": 33
      },
      "300": {
        "basis": "option",
        "material": "Helium, neon, argon or xenon",
        "role": "The gas in each wedge carries sound from generators 200 to a charged cavity wall.",
        "limit": "The gases are examples. The text allows parallel axes with an offset but gives no offset distance or wedge depth.",
        "source": "Fig. 1 · ref. 300 · ¶0040",
        "paragraph": 44
      },
      "301": {
        "basis": "unknown",
        "material": "Surface material unspecified",
        "role": "Each cavity has a face that would carry charge and vibrate acoustically to produce the proposed second field.",
        "limit": "The patent leaves the wall construction and the mechanism for maintaining charge during rotation open.",
        "source": "Fig. 2 · ref. 301 · ¶0029",
        "paragraph": 33
      },
      "400": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The emitters at opposite ends of the enclosure would excite the outer shell surface.",
        "limit": "The symbols locate the emitters but leave their physical design and attachment to the shell open.",
        "source": "Fig. 1 · ref. 400 · ¶0027",
        "paragraph": 31
      },
      "500": {
        "basis": "unknown",
        "material": "Power source unspecified",
        "role": "The electrical source would charge the shell and cavity surfaces and could also power motor 800.",
        "limit": "Figure 1 places the source below and to the right of the hub. Its depth in the model is inferred.",
        "source": "Fig. 1 · ref. 500 · ¶0027",
        "paragraph": 31
      },
      "600": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The crossbar supports the central drive and the two counter-rotating cavities.",
        "limit": "The model adds rails and end fittings. The patent gives no cross section or load ratings for the support.",
        "source": "Fig. 1 · ref. 600 · ¶0030",
        "paragraph": 34
      },
      "700": {
        "basis": "option",
        "material": "Insulating core with a metal coating such as aluminum",
        "role": "The wiring would connect the electrical source to the charged surfaces, sound generators and microwave emitters.",
        "limit": "The text discusses a coated wire and Figure 3 shows a separate excitation scheme. The filing gives no measured zero resistance for this wiring.",
        "source": "Fig. 1 · ref. 700 · ¶0044",
        "paragraph": 48
      },
      "800": {
        "basis": "unknown",
        "material": "Drive materials unspecified",
        "role": "The central drive would turn the two cavities in opposite directions for the proposed stabilizing effect.",
        "limit": "The hub shows the drive location. Its shaft arrangement and the means of balancing the two cavities are unresolved.",
        "source": "Fig. 1 · ref. 800 · ¶0027",
        "paragraph": 31
      }
    }
  },
  "rtsc": {
    "overview": "Pais proposes that a vibrating coated wire could carry current without resistance at room temperature. In Figure 2, separate circuits drive the wire and a coil around it.",
    "reading": "Figure 1 shows the wire alone. Figure 2 adds the coil. The cutaway enlarges the coating, and the glow and curved field lines illustrate predicted effects.",
    "gaps": [
      "A dimensioned wire cross section with material grades, coating tolerances and end contacts.",
      "A complete circuit drawing and measured waveforms for the wire and coil under load.",
      "Measurements of resistance and magnetic field expulsion at room temperature, with controls and uncertainty estimates."
    ],
    "parts": {
      "100": {
        "basis": "named",
        "material": "Insulating core with a PZT coating in Figure 2",
        "role": "The lower circuit supplies the wire, where Pais predicts a supercurrent along the boundary between the two layers.",
        "limit": "The filing provides no measured current distribution across that boundary.",
        "source": "Figs. 1–2 · ref. 100 · claims 1–2",
        "paragraph": 21
      },
      "110": {
        "basis": "option",
        "material": "Teflon or another insulating polymer",
        "role": "The core supports the coating and forms the inner side of the proposed current path.",
        "limit": "The description gives a polymer example without specifying a grade or core diameter.",
        "source": "Fig. 2 · ref. 110 · core description",
        "paragraph": 41
      },
      "120": {
        "basis": "named",
        "material": "Lead zirconate titanate (PZT) ceramic",
        "role": "In the illustrated version, the coating would deform under an electric field and vibrate the wire.",
        "limit": "Claim 2 names PZT. Claim 7 describes a separate aluminum version. The drawing gives no thickness tolerance.",
        "source": "Fig. 2 · ref. 120 · claims 2, 4 and 7",
        "paragraph": 16
      },
      "200": {
        "basis": "option",
        "material": "Same composite as wire 100",
        "role": "The coil surrounds the wire and would add a changing magnetic field to excite vibration.",
        "limit": "The description allows the same wire for the coil. Its pitch and clearance are schematic.",
        "source": "Fig. 2 · ref. 200 · claim 6",
        "paragraph": 43
      },
      "V": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The lower source supplies current pulses to the coated wire through its end contacts.",
        "limit": "The source symbol gives no internal circuit. The model adds the enclosure and display.",
        "source": "Fig. 2 · lower circuit · V(t)",
        "paragraph": 40
      },
      "V*": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The upper source drives the surrounding coil at a different pulse frequency from the wire.",
        "limit": "The application gives no fixed frequency ratio or measured timing trace.",
        "source": "Fig. 2 · upper circuit · V*(t)",
        "paragraph": 43
      }
    }
  },
  "tmb-bubble": {
    "overview": "This teaching diagram links a battery, power buses and a controller to two heated antennas. The author proposes that the antennas displace air around the hull and that changes in the resulting low-pressure region steer the craft.",
    "reading": "The boxes and arrows show functional connections. Their placement in the model illustrates the drawing’s layout. The source gives no physical sizes, component materials or measured lift.",
    "gaps": [
      "A dimensioned hull drawing with material specifications, total mass and a center of gravity.",
      "Power distribution and signal diagrams with component ratings, controller interfaces and a power budget.",
      "Independent pressure, airflow and force measurements that could distinguish the claimed lift from ordinary air motion."
    ],
    "parts": {
      "1": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The body encloses the control and power systems between the end antennas.",
        "limit": "The colored outline gives no structural cross section, wall thickness or joint design.",
        "source": "Lower left · Rigid Body label",
        "crop": [207, 403, 285, 111]
      },
      "2": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The author describes the heated antennas as electron sources connected to the buoyancy system at opposite ends.",
        "limit": "This drawing gives no antenna alloy, coating or heater construction.",
        "source": "Left tip · one of two heated antennas",
        "crop": [78, 247, 257, 157]
      },
      "3": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The attitude block links commands about vehicle orientation to the main controller.",
        "limit": "The drawing identifies no orientation sensors, coordinate system or feedback path.",
        "source": "Upper left · Attitude Command Control block",
        "crop": [269, 181, 221, 169]
      },
      "4": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The main controller links the attitude, propulsion and buoyancy blocks.",
        "limit": "The drawing gives no processor, signal definitions or timing logic.",
        "source": "Upper center · Main MCU block",
        "crop": [488, 191, 195, 165]
      },
      "5": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The propulsion block links to the right antenna and would steer by deforming the proposed bubble, according to the post.",
        "limit": "No control law or measured steering response accompanies the diagram.",
        "source": "Upper right · Propulsive System block and post text",
        "crop": [633, 184, 278, 156]
      },
      "6": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "An arrow from the AC bus indicates an alternating current supply to the buoyancy block.",
        "limit": "The sketch leaves the conversion hardware between the DC and AC buses undefined.",
        "source": "Lower left · ESS AC Buss block",
        "crop": [313, 330, 155, 141]
      },
      "7": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The buoyancy block supplies both antennas and connects to the main controller and power buses.",
        "limit": "The post describes pulses but supplies no circuit schematic or complete power budget.",
        "source": "Lower center · Buoyancy System and two upward arrows",
        "crop": [444, 322, 301, 152]
      },
      "8": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The DC bus distributes battery power to the buoyancy system and links to the AC bus.",
        "limit": "The drawing gives no bus rating, conductor sizes or protective devices.",
        "source": "Lower right · ESS DC Buss block",
        "crop": [707, 325, 162, 149]
      },
      "9": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The battery is the energy source shown beside the DC bus.",
        "limit": "Cell chemistry, capacity, mass and discharge rating are unspecified.",
        "source": "Lower right · Battery block",
        "crop": [830, 348, 221, 136]
      },
      "10": {
        "basis": "effect",
        "material": "Proposed low-pressure region",
        "role": "The author associates the boundary around the hull with buoyancy and steering.",
        "limit": "The drawing gives no pressure readings or force data. The animated boundary and lift are illustrative.",
        "source": "Bottom margin · Vacuum Bubble label",
        "crop": [228, 487, 389, 138]
      },
      "11": {
        "basis": "effect",
        "material": "Proposed air displacement",
        "role": "The arrows show the author’s proposed outward motion of air in response to an oscillating field.",
        "limit": "Arrow lengths show no calibrated velocity or flow rate.",
        "source": "Top margin · Air Pushed Away note and arrows",
        "crop": [217, 13, 913, 193]
      }
    }
  },
  "tmb-craft": {
    "overview": "The Brown-Cahill poster pairs heated antennas with moving diaphragms at opposite ends of a hull. The author proposes that these assemblies move ions along the skin while electrons form an outer boundary around the plasma.",
    "reading": "The poster identifies five internal control and power blocks, two gas lines and four valve symbols. The 3D enclosures and fittings give those symbols depth. The colored envelope illustrates a hypothesis about confinement.",
    "gaps": [
      "Dimensioned hull and end sections showing the diaphragm supports, antenna mounts and gas passages.",
      "Circuit and control diagrams connecting the five blocks to sensors, actuators and power sources.",
      "Measurements of plasma density, confinement time, power consumption and net force with uncertainty estimates."
    ],
    "parts": {
      "1": {
        "basis": "named",
        "material": "Thorium–zirconium coating",
        "role": "The poster assigns the heated antennas at the two ends the job of supplying electrons to the surrounding gas.",
        "limit": "The label describes a coating. It leaves the underlying conductor and coating thickness unspecified.",
        "source": "Lower left · heated antenna callout",
        "crop": [20, 454, 174, 85]
      },
      "2": {
        "basis": "named",
        "material": "4130 steel",
        "role": "Each diaphragm carries a magnet around its central opening and is intended to move ions along the hull.",
        "limit": "The poster gives the grade as 4130. The thickness on the separate Plasma Modulator sketch cannot be assumed for this craft.",
        "source": "Lower right · purple diaphragm callout",
        "crop": [1091, 388, 138, 226]
      },
      "3": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The coils face the permanent magnets and are intended to drive the two diaphragms like loudspeakers.",
        "limit": "The poster gives no conductor material, winding layout or magnet grade.",
        "source": "Right margin · Diaphragm Drive Coils arrow",
        "crop": [1031, 115, 197, 134]
      },
      "4": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The right power block feeds one antenna and is described as working in phase with the opposite end.",
        "limit": "The poster labels a signal but omits the supply circuit and connection between the two ends.",
        "source": "Inside hull · right orange block",
        "crop": [603, 214, 150, 97]
      },
      "5": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The master controller coordinates the timing and strength of the signals sent to the modulators and transmitters.",
        "limit": "The diaphragm note mentions current sensing and feedback. The poster gives no full control diagram for the proposed envelope.",
        "source": "Inside hull · upper central controller",
        "crop": [438, 202, 164, 75]
      },
      "6": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The upper left controller is assigned to the gas mixture system alongside the seed gas line.",
        "limit": "The drawing does not show which valves it commands or how it senses the mixture.",
        "source": "Inside hull · Gas Mixture MCU block",
        "crop": [302, 178, 154, 54]
      },
      "7": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The left antenna connects to a block the author calls an electron reservoir, intended to influence electron motion.",
        "limit": "The poster does not explain how the reservoir would store or release charge.",
        "source": "Inside hull · left orange block",
        "crop": [305, 218, 145, 91]
      },
      "8": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The author proposes that steering commands change the shape of the plasma envelope to produce motion.",
        "limit": "The block description gives no actuator mapping or measured relationship between a command and a force.",
        "source": "Inside hull · lower central resolver block",
        "crop": [435, 269, 172, 65]
      },
      "9": {
        "basis": "named",
        "material": "Propane and helium",
        "role": "The upper line carries the proposed seed gas, propane, while the poster assigns helium to diaphragm lubrication on the lower line.",
        "limit": "The poster shows two valve symbols per line but omits tank materials, seals and pressure limits.",
        "source": "Inside hull · upper and lower lines with crossed circles",
        "crop": [522, 157, 269, 210]
      },
      "10": {
        "basis": "effect",
        "material": "Proposed plasma region",
        "role": "The author places compression waves from the diaphragms in the gap between the skin and the outer envelope.",
        "limit": "The poster provides no measured wave speeds or thickness for this region.",
        "source": "Above hull · narrow band between red arrows",
        "crop": [240, 135, 545, 45]
      },
      "11": {
        "basis": "effect",
        "material": "Proposed electron layer",
        "role": "The poster describes a sheet of electrons that would confine the plasma around the hull.",
        "limit": "The luminous membrane represents a proposed field boundary. The poster provides no confinement measurements.",
        "source": "Lower left · soliton envelope note above title",
        "crop": [204, 496, 350, 57]
      },
      "12": {
        "basis": "effect",
        "material": "Proposed electron concentration",
        "role": "The poster depicts electrons gathering near the ends within the larger plasma envelope.",
        "limit": "The model infers the shape of these concentrations. The drawing gives no measured electron density.",
        "source": "Top center · note about electron bunching",
        "crop": [292, 85, 475, 58]
      }
    }
  },
  "tmb-mod": {
    "overview": "The sketch places a heated antenna through an opening in a steel diaphragm. The author proposes that diaphragm motion changes ionization in the gas around the antenna and draws three distinct regions in the plume.",
    "reading": "The side section identifies the diaphragm stock, antenna coating and feed insulation. The model interprets the magnet profiles as a continuous ring and extends the colored regions around the axis. Their boundaries are illustrative.",
    "gaps": [
      "A dimensioned end view and section showing the diaphragm restraint, magnet geometry and clearance around the antenna.",
      "A complete feed and cooling diagram, insulation ratings and a documented assessment of the proposed materials.",
      "Measured diaphragm displacement and spatial measurements of ionization, gas flow and temperature."
    ],
    "parts": {
      "1": {
        "basis": "named",
        "material": "Stamped 4130 steel, 0.250 in",
        "role": "The diaphragm surrounds the antenna opening and is intended to vary ionization as it moves.",
        "limit": "The sketch gives a thickness but no diameter, edge restraint or allowable travel.",
        "source": "Lower left · material note below Modulation Diaphragm",
        "crop": [225, 688, 446, 191]
      },
      "2": {
        "basis": "named",
        "material": "Thorium coating",
        "role": "The heated antenna extends from the central feed into the region the author labels electron rich.",
        "limit": "The sketch names the coating but gives no substrate material, thickness or heater detail.",
        "source": "Center left · antenna label above the pink tip",
        "crop": [244, 304, 431, 175]
      },
      "3": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The magnet sits behind the diaphragm and faces the proposed drive assembly.",
        "limit": "The drawing gives no magnet grade or end view to confirm whether the two profiles form a ring.",
        "source": "Upper left · Permanent Magnet leader",
        "crop": [172, 138, 546, 186]
      },
      "4": {
        "basis": "named",
        "material": "Water coolant",
        "role": "The support pillar carries the diaphragm modulator feed, which the sketch describes as water cooled.",
        "limit": "The pillar material, internal passages and cooling connections are unspecified.",
        "source": "Upper right · support pillar callout",
        "crop": [751, 173, 499, 183]
      },
      "5": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The central electrical feed leads to the heated antenna through the diaphragm opening.",
        "limit": "The drawing identifies the surrounding insulation but omits the conductor material and termination detail.",
        "source": "Center right · High Voltage label",
        "crop": [682, 329, 540, 141]
      },
      "6": {
        "basis": "named",
        "material": "Calcium copper titanate",
        "role": "The sketch assigns this material the role of electrically insulating the central feed.",
        "limit": "The last word of the material label is cut off at the edge. We read it as titanate. The sheet gives no insulation thickness or verified electrical rating.",
        "source": "Center right · lower edge of the feed",
        "crop": [757, 414, 493, 102]
      },
      "7": {
        "basis": "option",
        "material": "Propane as an example",
        "role": "The sketch places the gas supply behind the diaphragm beside the central antenna opening.",
        "limit": "The alternative wording “thorium mercury” is ambiguous. The drawing gives no defined mixture.",
        "source": "Upper right · Cold Gas note",
        "crop": [701, 10, 549, 193]
      },
      "8": {
        "basis": "effect",
        "material": "Proposed electron-rich region",
        "role": "The innermost colored region represents a concentration of electrons around the antenna.",
        "limit": "The color indicates a label on the sketch. It carries no density or temperature scale.",
        "source": "Left center · yellow and orange band",
        "crop": [29, 359, 445, 196]
      },
      "9": {
        "basis": "effect",
        "material": "Proposed mixed plasma",
        "role": "The lower band represents ions and electrons together beyond the inner region.",
        "limit": "The sketch gives no measured boundary or relative particle densities.",
        "source": "Lower left · Ion-Electron Zone label",
        "crop": [46, 505, 507, 120]
      },
      "10": {
        "basis": "effect",
        "material": "Proposed ion-rich region",
        "role": "The author places an ion-rich region outside the electron-rich core above the antenna.",
        "limit": "The model extends this band around the axis. The sketch gives no evidence of rotational symmetry.",
        "source": "Upper left · purple Ion Rich Zone band",
        "crop": [3, 190, 311, 171]
      }
    }
  },
  "tmb-pump": {
    "overview": "The author proposes a plasma alternator. A piston changes the chamber volume while two groups of screens feed an electrical output. Separate orange leads connect the ionizer to the ends of the screen stack.",
    "reading": "The side view shows two orange circles and 18 narrow screen outlines. The model treats the circles as rings facing the viewer and the screens as discs across the tube. An end view and a section through an electrode are missing.",
    "gaps": [
      "Dimensioned end and side sections showing the electrodes, screen supports, bore and piston clearances.",
      "Chamber pressure and temperature limits, seal specifications and containment details for the listed gases.",
      "A complete circuit diagram and measured power balance covering the ionizer, drive, magnetron and output under load."
    ],
    "parts": {
      "1": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The ionizer supplies the two orange contacts on either side of the screen stack.",
        "limit": "The block has electrical labels but no internal circuit or insulation specification.",
        "source": "Upper left · Min Field Ionizer block",
        "crop": [183, 94, 292, 194]
      },
      "2": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The model interprets the orange circles as electrodes for the proposed discharge through the gas.",
        "limit": "No end view confirms the ring shape, orientation or mounts. The copper color is illustrative.",
        "source": "Chamber · orange circles at both ends of the stack",
        "crop": [43, 477, 518, 204]
      },
      "3": {
        "basis": "named",
        "material": "Hastelloy",
        "role": "The drawing connects alternating screens to the red and blue output leads to collect charge from the chamber.",
        "limit": "The alloy grade, mesh pattern and spacing are unspecified. The model infers a circular outline.",
        "source": "Lower center · screen material callout",
        "crop": [299, 583, 253, 243]
      },
      "4": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The two screen leads meet an output network with a coil on the blue side and a capacitor across the terminals.",
        "limit": "The drawing gives no component values, load specification or measured output trace.",
        "source": "Upper left · output block below the ionizer",
        "crop": [181, 298, 298, 190]
      },
      "5": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The piston moves along the cylinder to vary chamber volume and pressure.",
        "limit": "The temperature rating does not identify the piston material. The drawing omits stroke length and seal details.",
        "source": "Center · piston beside the orange circle",
        "crop": [445, 467, 240, 223]
      },
      "6": {
        "basis": "named",
        "material": "Chrome-moly cylinder",
        "role": "The linear motor drives the piston along the chamber axis.",
        "limit": "The material label applies to the cylinder alone. The model interprets rows of circles as winding sections.",
        "source": "Lower right · linear servo and cylinder notes",
        "crop": [857, 653, 368, 212]
      },
      "7": {
        "basis": "named",
        "material": "Water coolant",
        "role": "The jacket surrounds the cylinder to carry heat away from the chamber.",
        "limit": "The sketch names the coolant but leaves the jacket material, internal passages and heat load unspecified.",
        "source": "Below the piston · Water Jacket callout",
        "crop": [537, 617, 282, 150]
      },
      "8": {
        "basis": "unknown",
        "material": "Not specified",
        "role": "The magnetron represents a microwave input beneath the chamber near the piston end of the stack.",
        "limit": "The port shape is inferred. The sketch gives no detail of how the microwave energy enters the gas.",
        "source": "Below the right orange circle · magnetron symbol",
        "crop": [392, 623, 251, 173]
      },
      "9": {
        "basis": "named",
        "material": "Mercury and sulfur hexafluoride (SF₆)",
        "role": "The reservoir would supply the chamber with gas. The drawing also shows a filament heater and a metal ion feed at the inlet.",
        "limit": "The sketch lists constituents but provides no verified gas specification or containment design.",
        "source": "Lower left · Ion Seed Gas reservoir and inlet",
        "crop": [132, 646, 292, 167]
      },
      "10": {
        "basis": "effect",
        "material": "Airflow",
        "role": "Arrows show air moving behind the piston along the drive axis as the piston travels.",
        "limit": "The model infers a hollow rod and side openings. The sketch gives no passage dimensions or measured flow.",
        "source": "Right half · arrows along the pink shaft",
        "crop": [620, 500, 615, 180]
      }
    }
  },
  "tmb-reactor": {
    "overview": "The archive depicts a proposed fusion drive. Magnetic fields would hold a plasma in the chamber and direct some charged particles out of the nozzle to produce thrust.",
    "reading": "This drawing was created for the archive. It has no corresponding TMB source sketch or Pais filing. The colors distinguish particle paths, and the flashes illustrate a proposed proton–boron reaction.",
    "gaps": [
      "An engineering drawing of the chamber and nozzle, with dimensions, joining details and material specifications.",
      "A complete account of input power, heat rejection, radiation exposure and structural loads.",
      "Independent measurements of confinement, reaction rate, energy balance and thrust for one documented configuration."
    ],
    "parts": {
      "1": {
        "basis": "unknown",
        "material": "Conductor unspecified",
        "role": "The two end coils represent stronger magnetic fields near the ends of the chamber, intended to help confine the plasma.",
        "limit": "The copper color, number of turns and coil cross sections are artistic choices.",
        "source": "Chamber ends · two mirror coils"
      },
      "2": {
        "basis": "unknown",
        "material": "Wall material unspecified",
        "role": "The vessel would separate the plasma region from its surroundings.",
        "limit": "Wall thickness, vacuum seals, heat loads and surface protection have no specifications in this illustration.",
        "source": "Central section · chamber wall"
      },
      "3": {
        "basis": "effect",
        "material": "Protons and boron-11 nuclei",
        "role": "The glowing region represents plasma on closed magnetic field lines in a field-reversed configuration (FRC).",
        "limit": "The proposed fuel is identified. The glow gives no evidence of confinement or a measured fusion rate.",
        "source": "Chamber center · circulating plasma"
      },
      "4": {
        "basis": "unknown",
        "material": "Injector materials unspecified",
        "role": "The two angled units represent sources of neutral atoms intended to heat and supply the plasma.",
        "limit": "The illustration gives no beam profile, energy budget or internal injector design.",
        "source": "Left end · angled injectors"
      },
      "5": {
        "basis": "effect",
        "material": "Magnetic field geometry",
        "role": "The lines outside the central plasma trace a proposed path through the chamber and into the expanding nozzle.",
        "limit": "These are drawn curves. They give no calibrated field strength or measured particle trajectories.",
        "source": "Between the central plasma and chamber wall"
      },
      "6": {
        "basis": "unknown",
        "material": "Coil and support materials unspecified",
        "role": "The flared end represents an expanding magnetic field intended to direct charged particles away from the chamber.",
        "limit": "The visible bell is illustrative. The drawing supplies no field map or evidence that particles detach from the field.",
        "source": "Right end · flared nozzle"
      },
      "7": {
        "basis": "effect",
        "material": "Alpha particles (helium nuclei)",
        "role": "The plume represents charged reaction products leaving the device and carrying momentum.",
        "limit": "The bright bands are artistic. Their spacing and brightness give no measure of exhaust speed or thrust.",
        "source": "Beyond the nozzle · exhaust plume"
      }
    }
  },
  "volfson": {
    "overview": "Volfson puts two moving arrays of electromagnets inside a superconducting shell. The arrays apply variable magnetic fields. He proposes that unequal vacuum pressure around the craft could provide propulsion. No thrust measurement accompanies this mechanism.",
    "reading": "Figure 1 shows a section through the motor axis. The reconstruction keeps the shell and cabin fixed and moves the two carriers in opposite directions. It divides the example of 124 coils equally, with rows of 12, 22 and 28 per side. Row spacing, surface tiles and interior finishes are illustrative.",
    "gaps": [
      "A dimensioned shell, validated superconducting joints, thermal interfaces and a refrigeration budget for the entire outer surface.",
      "Rotor balancing, power transfer across moving interfaces, bearing clearances and a measured magnetic field map at the shield.",
      "A calibrated force measurement that separates vibration, magnetic interaction and heat transfer from any proposed thrust."
    ],
    "parts": {
      "1": {
        "basis": "option",
        "material": "Yttrium barium copper oxide (YBCO)",
        "role": "Forms the hollow outer shell. The patent gives a high-temperature superconductor cooled to about 40 K as an example.",
        "limit": "The drawing gives no load path through the ceramic, joint design or cooling circuit. The roughly five-meter span described later is a concept dimension.",
        "source": "Fig. 1 · 1 · ¶0052",
        "paragraph": 58,
        "sheet": 1
      },
      "2": {
        "basis": "option",
        "material": "Insulating material such as foamed ceramic",
        "role": "The joined shells surround the occupied and equipment compartments. Volfson intends them to isolate the interior from cold and electromagnetic fields.",
        "limit": "Thermal insulation alone would give no assurance of magnetic shielding. Both forms of protection require independent measurements.",
        "source": "Fig. 1 · 2 · ¶0053",
        "paragraph": 59,
        "sheet": 1
      },
      "3": {
        "basis": "option",
        "material": "Foamed ceramic example from shield 2",
        "role": "Forms the curved roof over the crew stations. The upper rotating element follows its exterior contour.",
        "limit": "No separate grade, wall thickness, pressure rating or support for the drive penetration is specified.",
        "source": "Fig. 1 · 3 · ¶0053",
        "paragraph": 59,
        "sheet": 1
      },
      "4": {
        "basis": "option",
        "material": "Foamed ceramic example from shield 2",
        "role": "Surrounds the machinery below the cabin and joins the upper shell at the deck.",
        "limit": "The drawing leaves the joints and service routing through the shell unresolved.",
        "source": "Fig. 1 · 4 · ¶0053",
        "paragraph": 59,
        "sheet": 1
      },
      "5": {
        "basis": "unknown",
        "material": "Carrier support material unspecified",
        "role": "Maintains the concentric arrangement of the two carriers between the shields. Separate motors sit along the central axis.",
        "limit": "The patent leaves the bearing arrangement, structural loads and thermal isolation of the drive unspecified.",
        "source": "Fig. 1 · 5 · ¶0054",
        "paragraph": 60,
        "sheet": 1
      },
      "6": {
        "basis": "unknown",
        "material": "Upper rotor material unspecified",
        "role": "Moves the upper coil array relative to the shield. The animation fixes the shell as the reference frame.",
        "limit": "The angular speed, balance and rotor profile here illustrate the motion only.",
        "source": "Fig. 1 · 6 · ¶0055",
        "paragraph": 61,
        "sheet": 1
      },
      "7": {
        "basis": "unknown",
        "material": "Lower rotor material unspecified",
        "role": "Supports the lower set of field generators. Both carriers can move independently in the proposal.",
        "limit": "Opposite rotation in this view does not establish torque balance, which also depends on inertia and speed.",
        "source": "Fig. 1 · 7 · ¶0055",
        "paragraph": 61,
        "sheet": 1
      },
      "8": {
        "basis": "unknown",
        "material": "Solenoids or electromagnets, conductor unspecified",
        "role": "Applies a changing magnetic field to the inner face of the outer shell. The first two groups of winding highlights illustrate excitation.",
        "limit": "Actual currents, insulation, cooling paths and field distribution remain unresolved.",
        "source": "Fig. 1 · 8 · ¶0056",
        "paragraph": 62,
        "sheet": 1
      },
      "9": {
        "basis": "unknown",
        "material": "Lower winding material unspecified",
        "role": "The lower generators pass close to the bottom of the shell. The blue overlay represents local coupling.",
        "limit": "The illustration has no field scale. Fields from individual coils require vector mapping at each point.",
        "source": "Fig. 1 · 9 · ¶0057",
        "paragraph": 63,
        "sheet": 1
      },
      "10": {
        "basis": "effect",
        "material": "Magnetic flux shown schematically",
        "role": "The lines in Fig. 1 indicate the field applied to the superconducting shell. Blue highlights in the model follow the generators.",
        "limit": "The later vortices and vacuum-pressure contours represent the inventor’s interpretation. The drawings establish no gravitational coupling.",
        "source": "Fig. 1 · 10 · ¶0058",
        "paragraph": 64,
        "sheet": 1
      },
      "11": {
        "basis": "unknown",
        "material": "Power module construction unspecified",
        "role": "The source feeds the motors, controller and field generators. A nuclear generator appears as one possible source in the text.",
        "limit": "Only the exterior envelope is shown. There is no validated plant, conversion cycle, heat sink or power balance.",
        "source": "Fig. 1 · 11 · ¶0060",
        "paragraph": 66,
        "sheet": 1
      },
      "12": {
        "basis": "option",
        "material": "Oxygen, water and food are listed",
        "role": "The lower bay contains consumables for the crew. The figure groups the cylinders and the adjacent rack together.",
        "limit": "The contents of each container, pressure systems, recycling and mission duration remain unspecified.",
        "source": "Fig. 1 · 12 · ¶0061",
        "paragraph": 67,
        "sheet": 1
      },
      "13": {
        "basis": "unknown",
        "material": "Electronic assembly unspecified",
        "role": "Coordinates the field generators, motor drives and power source. The control screens illustrate this function.",
        "limit": "The text later reuses 8 for the controller. Figure 1 and the first description assign it 13. No control law or sensor suite is provided.",
        "source": "Fig. 1 · 13 · ¶0062",
        "paragraph": 68,
        "sheet": 1
      },
      "14": {
        "basis": "effect",
        "material": "Occupied space within the cabin",
        "role": "The drawing places two operators at controls on either side of the upper motor. The seat forms indicate the proposed work positions.",
        "limit": "The patent also allows remote operation. Access, clearance and environmental protection are unresolved.",
        "source": "Fig. 1 · 14 · ¶0064",
        "paragraph": 70,
        "sheet": 1
      }
    }
  },
  "haisch": {
    "overview": "Haisch and Moddel propose passing gas repeatedly through microscopic gaps between conductors. They predict that atoms entering a coated region would emit radiation and recover energy on leaving it. A water bath would absorb the radiation. Sustained net power from this cycle remains unverified.",
    "reading": "Figure 2 gives the circuit. The model uses the bonded wafer pair from Figures 4A–D inside it. Gas enters through the top, spreads across the central groove and escapes from opposite edges into the surrounding enclosure. The open view removes part of the jacket and upper wafer. Stripe count is reduced and the layer thicknesses and gap are enlarged independently.",
    "gaps": [
      "Flatness, alignment and leak measurements across the bonded area, including the gas connector and the seals at both ends of the groove.",
      "Measured gas flow and pressure drop through the finished gaps, together with motor input and heat lost at the pump.",
      "Calibrated heat measurements with matched control chips, accounting for compression, light, vibration and heat exchange with the room."
    ],
    "parts": {
      "10": {
        "basis": "option",
        "material": "Working gas · helium, neon, argon, krypton or xenon",
        "role": "The patent lists five noble gases as candidates. The assembly directs the same gas through a series of coated and bare regions in each channel.",
        "limit": "The filing gives multiple cavity designs and gas choices. The moving marker illustrates one path through the bonded plates.",
        "source": "Fig. 2 · ref. 10 · channel array",
        "sheet": 1,
        "paragraph": 60
      },
      "22": {
        "basis": "unknown",
        "material": "Pump body material unspecified",
        "role": "The pump maintains recirculation. It takes gas from the surrounding collection space and returns it to the wafer inlet.",
        "limit": "Figure 2 represents the pump as a block. Rotor geometry, shaft seal, performance curve and efficiency remain unspecified.",
        "source": "Fig. 2 · ref. 22 · gas pump",
        "sheet": 1,
        "paragraph": 60
      },
      "24": {
        "basis": "option",
        "material": "Water as an infrared absorber",
        "role": "A water layer surrounding the sealed gas volume could absorb infrared light. The illustrated annular section represents this layer.",
        "limit": "The source gives no complete heat balance for the bath. Background heating and losses could affect any temperature change.",
        "source": "Fig. 2 · ref. 24 · capture medium · ¶0069",
        "sheet": 1,
        "paragraph": 79
      },
      "26": {
        "basis": "unknown",
        "material": "Heat exchanger material unspecified",
        "role": "An exchanger could carry absorbed heat away from the bath. The filing also discusses conversion into electrical power.",
        "limit": "The schematic leaves the thermal coupling, flow arrangement and available temperature difference open. Fins and bolted plates are model choices.",
        "source": "Fig. 2 · ref. 26 · output stage",
        "sheet": 1,
        "paragraph": 60
      },
      "28": {
        "basis": "unknown",
        "material": "Gas line material unspecified",
        "role": "The feed line carries pressurized gas to the connector. A separate path recovers the gas released by both wafer edges.",
        "limit": "The source specifies a closed circuit. Pipe diameter, bends, fittings and the return port location remain open.",
        "source": "Fig. 2 · ref. 28 · gas tubing · ¶0068",
        "sheet": 1,
        "paragraph": 78
      },
      "41": {
        "basis": "effect",
        "material": "Outlet edge of the bonded wafers",
        "role": "Openings along the south and north faces discharge into a common collection space. The model faces the south edge toward the viewer.",
        "limit": "The outlet geometry is enlarged so individual passages are visible. The number shown is illustrative.",
        "source": "Fig. 4B · ref. 41 · south edge · ¶0067",
        "sheet": 3,
        "paragraph": 77
      },
      "42": {
        "basis": "named",
        "material": "Sapphire · 250 µm example thickness",
        "role": "The lower plate supports patterned platinum and silica. A shallow transverse trench forms the lower half of the distribution groove.",
        "limit": "Flatness and bow would affect the open gas path. The drawing omits a tolerance stack for the completed joint.",
        "source": "Figs. 4B–D · ref. 42 · lower plate · ¶0070",
        "sheet": 3,
        "paragraph": 80
      },
      "43": {
        "basis": "effect",
        "material": "Gas-filled cut in the sapphire pair",
        "role": "The two mating trenches form a central passage. The example combines two cuts 50 µm deep into a conduit roughly 100 µm square.",
        "limit": "Distribution to all passages would depend on alignment, obstructions and pressure variations along the conduit.",
        "source": "Figs. 4A, 4C–D · ref. 43 · ¶0067",
        "sheet": 3,
        "paragraph": 77
      },
      "44": {
        "basis": "named",
        "material": "Sapphire · 250 µm example thickness",
        "role": "The upper plate closes the channels and carries the central feed bore. Platinum stripes on its underside face those on the lower wafer.",
        "limit": "The model uses blue shading to distinguish the wafers. The source gives no complete optical or thermal model of the bonded stack.",
        "source": "Figs. 4B–D · ref. 44 · upper plate · ¶0070",
        "sheet": 3,
        "paragraph": 80
      },
      "45": {
        "basis": "effect",
        "material": "Closed ends of the central groove",
        "role": "The channel stops before the east and west edges. Gas must leave through the passages running toward the other two edges.",
        "limit": "The drawing marks a sealed region. The width of each margin and its local pressure capacity are unresolved.",
        "source": "Fig. 4A · ref. 45 · end seal · ¶0067",
        "sheet": 3,
        "paragraph": 77
      },
      "46": {
        "basis": "named",
        "material": "Platinum · 40 nm coating example",
        "role": "The preferred design alternates 2 µm metal bands with 2 µm bare intervals. Facing bands define the small conducting cavities.",
        "limit": "The coating stops at spacer ribs. The diagram leaves tolerances for overlap, roughness and film continuity unresolved.",
        "source": "Figs. 4A–D · ref. 46 · strips · ¶0070",
        "sheet": 3,
        "paragraph": 80
      },
      "47": {
        "basis": "effect",
        "material": "Bore through the upper sapphire plate",
        "role": "This opening leads from the connector into the midpoint of the distribution channel. The preferred design gives a 1 mm bore.",
        "limit": "The model exposes the bore in section. The patent does not specify a machining tolerance or a sealing test.",
        "source": "Fig. 4D · ref. 47 · feed opening · ¶0067",
        "sheet": 3,
        "paragraph": 77
      },
      "48": {
        "basis": "named",
        "material": "Silicon dioxide · 200 nm spacer height",
        "role": "Opposing silica deposits meet at the bond. The example gives ribs 5 µm wide on a 0.5 mm pitch to guide flow across the conducting stripes.",
        "limit": "The 200 nm value describes the spacer height. Metal on both wafers reduces local clearance between facing stripes.",
        "source": "Figs. 4A–C · ref. 48 · spacers · ¶0070",
        "sheet": 3,
        "paragraph": 80
      },
      "49": {
        "basis": "unknown",
        "material": "Ring material unspecified · epoxy bond named",
        "role": "The collar seals the line to the inlet in the upper wafer. The example gives a ring diameter of 2.5 mm and identifies epoxy as the adhesive.",
        "limit": "Thermal expansion, adhesion to sapphire and the allowable load from connecting tubing require testing.",
        "source": "Fig. 4D · ref. 49 · feed collar · ¶0070",
        "sheet": 3,
        "paragraph": 80
      }
    }
  },
  "tajmar": {
    "overview": "Tajmar and de Matos propose two simultaneous rotations. Superconducting bodies spin about their own horizontal axes while the pair orbits a vertical axis. The authors predict a gravitational field inside a central recess. A usable field remains unverified.",
    "reading": "The reconstruction follows the cryostat in Fig. 6. It uses the radial geometry of Fig. 3 and a ring profile based on Fig. 1. The bearing posts, rotating platform, enclosure depth and drive mounts fill gaps in the section drawing. The magnetic gate in Fig. 5 belongs to a different variant.",
    "gaps": [
      "A dimensioned arrangement for the coils, bearings, drive, moving electrical connections and cryostat clearances.",
      "Cryogenic heat loads, measured superconducting properties during rotation and the loss of cooling under fault conditions.",
      "Independent measurements with thermal, magnetic and vibration controls and a quantified limit on acceleration in the central well."
    ],
    "parts": {
      "1": {
        "basis": "option",
        "material": "Superconducting material, niobium example",
        "role": "The two bodies rotate about their own local axes. The text considers both low- and high-temperature superconductors and later gives a niobium example.",
        "limit": "The application leaves the rotor cross section, heat input and field margins open. A gold stripe makes spin visible.",
        "source": "Fig. 6 · 1 · ¶0013",
        "paragraph": 12,
        "sheet": 6
      },
      "3": {
        "basis": "unknown",
        "material": "Vessel and insulating layers unspecified",
        "role": "Surrounds the moving assembly and holds the cryogen beneath it. The cut reveals the insulating gap between the skins.",
        "limit": "The drawing provides no joint, insulation, vapor recovery or pressure-control design. The model shows only the envelope.",
        "source": "Fig. 6 · 3 · ¶0013",
        "paragraph": 12,
        "sheet": 6
      },
      "4": {
        "basis": "option",
        "material": "Liquid helium or liquid nitrogen",
        "role": "The authors describe evaporation cooling. The fluid choice depends on the temperature required by the superconducting material.",
        "limit": "The blue shading identifies the liquid. A nitrogen bath would be too warm for the cited niobium example. No refrigerant capacity is established.",
        "source": "Fig. 6 · 4 · ¶0013",
        "paragraph": 12,
        "sheet": 6
      },
      "5": {
        "basis": "unknown",
        "material": "Winding material unspecified",
        "role": "A rotating magnetic field would spin each body around axis A. The upper and lower pole positions follow the section through the apparatus.",
        "limit": "The drawing leaves winding geometry, supply phasing and losses open. Highlighted coils indicate activity only.",
        "source": "Fig. 6 · 5 · ¶0013",
        "paragraph": 12,
        "sheet": 6
      },
      "6": {
        "basis": "effect",
        "material": "Open recess in the cryostat",
        "role": "The well extends down between the two moving bodies. Its interior is the proposed measurement region.",
        "limit": "A change of signal in the well would require controls for motion of the cryostat itself, magnetic pickup and thermal drift.",
        "source": "Fig. 6 · 6 · ¶0013",
        "paragraph": 12,
        "sheet": 6
      },
      "A": {
        "basis": "effect",
        "material": "Local axis of rotation",
        "role": "The first axis points along a radius in this arrangement. It turns with the carrier and stays perpendicular to the vertical axis R.",
        "limit": "Figure 4 shows a separate parallel-axis variant. The shafts in this reconstruction illustrate one way to locate the centers.",
        "source": "Fig. 3 · A · ¶0008",
        "paragraph": 7,
        "sheet": 3
      },
      "R": {
        "basis": "effect",
        "material": "Second axis of rotation",
        "role": "Each rotor center travels in a circle around the well. The authors mention an orbital motor or additional fields.",
        "limit": "The marked annular platform illustrates orbital motion. The filing specifies no detailed mechanical transmission.",
        "source": "Fig. 6 · R · ¶0013",
        "paragraph": 12,
        "sheet": 6
      },
      "g": {
        "basis": "effect",
        "material": "Hypothetical gravitational acceleration",
        "role": "Figure 6 draws upward arrows at the center of the apparatus. The authors propose that reversing one rotation reverses the field.",
        "limit": "The arrows are a directional overlay. Their motion represents no measured acceleration or energy flow.",
        "source": "Fig. 6 · g · ¶0013",
        "paragraph": 12,
        "sheet": 6
      }
    }
  },
  "white": {
    "overview": "White proposes a potential difference between two connected walls and a separate antenna in the gap. The scope compares the antenna with the common reference. The moving trace illustrates that comparison. Establishing a usable energy source requires an independent power balance under load.",
    "reading": "Figure 1 supplies three rectangular antenna legs and the circuit. Figure 2 shows vertical cells on a substrate. The model borrows that support and enlarges the spacing to expose the center. The scope and leads use a separate scale. G, IN, REF and V identify unnumbered circuit elements in the drawing.",
    "gaps": [
      "A common set of dimensions, surface finishes, contact materials and dielectric properties for the exact three-pillar cell.",
      "Independent controls for light exposure, temperature gradients, electrostatic pickup, leakage and offsets at dissimilar contacts.",
      "Long-duration power measurements into calibrated loads, with all external inputs tracked and matched control devices tested alongside."
    ],
    "parts": {
      "102": {
        "basis": "option",
        "material": "Conductive wall · metals or doped semiconductors",
        "role": "This plate sets one boundary of the cavity. White lists gold, aluminum, platinum, copper, titanium nitride and other conductor options.",
        "limit": "Metal color in the reconstruction distinguishes the electrodes. The example in Figure 1 gives no final choice of wall material.",
        "source": "Fig. 1 · ref. 102 · first wall · ¶0027",
        "sheet": 1,
        "paragraph": 31
      },
      "104": {
        "basis": "option",
        "material": "Second conductor · metal or semiconductor",
        "role": "The facing plate connects to the same reference as wall 102. White permits the walls and antenna to use identical or different materials.",
        "limit": "Surface chemistry, work functions and contact potentials would affect a measurement. The visual cut removes part of this plate.",
        "source": "Fig. 1 · ref. 104 · second wall · ¶0027",
        "sheet": 1,
        "paragraph": 31
      },
      "106": {
        "basis": "option",
        "material": "Metal or conductive semiconductor · several options",
        "role": "The Fig. 1 antenna has three parallel pillars. The patent also describes round and prismatic cross sections. A conductive bridge joins the illustrated legs.",
        "limit": "The metal finish identifies the pickup. The drawing gives no manufacturing dimensions for this exact fork.",
        "source": "Fig. 1 · ref. 106 · pickup · ¶0029",
        "sheet": 1,
        "paragraph": 33
      },
      "108": {
        "basis": "option",
        "material": "Vacuum, air, gas, liquid or solid dielectric",
        "role": "The gap runs from one wall to the other, including the antenna. The related Figure 2 example gives a 10 µm gap and pillars 5 µm in diameter.",
        "limit": "The model enlarges this space. Tunneling, dielectric leakage and fabrication errors become important for smaller gaps.",
        "source": "Fig. 1 · ref. 108 · full gap · ¶0027",
        "sheet": 1,
        "paragraph": 31
      },
      "208": {
        "basis": "option",
        "material": "Semiconductor on an insulating layer",
        "role": "In Figure 2 the vertical cell rises from an insulating support. The filing describes a semiconductor wafer with the walls and pillars etched from its conductive layer.",
        "limit": "The support shown here combines the vertical geometry with the simpler Figure 1 circuit. Pad sizes and track routing are illustrative.",
        "source": "Fig. 2 · ref. 208 · substrate · ¶0036",
        "sheet": 2,
        "paragraph": 40
      },
      "G": {
        "basis": "unknown",
        "material": "Common trace conductor unspecified",
        "role": "The two ground symbols establish the same potential for both walls. A metal path across the near edge represents their common node.",
        "limit": "The drawing describes a connection, leaving the actual interconnect pattern and its contact resistance open.",
        "source": "Fig. 1 · wall ground symbols · ¶0028",
        "sheet": 1,
        "paragraph": 32
      },
      "IN": {
        "basis": "unknown",
        "material": "Signal lead conductor unspecified",
        "role": "One terminal connects to the antenna. The upper lead represents the measurement path from the fork to the instrument.",
        "limit": "Cable capacitance, pickup and contact voltages could influence a small signal. The geometry is schematic.",
        "source": "Fig. 1 · antenna connection · ¶0028",
        "sheet": 1,
        "paragraph": 32
      },
      "REF": {
        "basis": "unknown",
        "material": "Reference lead conductor unspecified",
        "role": "The lower cable connects the other meter input to the common node shared by the two walls.",
        "limit": "The filing gives no lead composition, reference routing or ground impedance for this drawing.",
        "source": "Fig. 1 · scope ground connection · ¶0028",
        "sheet": 1,
        "paragraph": 32
      },
      "V": {
        "basis": "unknown",
        "material": "Instrument housing material unspecified",
        "role": "An oscilloscope displays voltage relative to the reference. An animated line illustrates the proposed offset. The later figures describe other instruments and array tests.",
        "limit": "The model gives no measured amplitude. A voltage reading alone cannot identify an energy source or establish the power delivered to a load.",
        "source": "Fig. 1 · oscilloscope · ¶0028",
        "sheet": 1,
        "paragraph": 32
      }
    }
  },
  "mcguire": {
    "overview": "McGuire proposes confining hot plasma in a cylindrical vessel. Two suspended coils, a central ring, four outer rings and two end mirrors would form three magnetic wells. The patent describes carrying heat to an external load. The drawings do not establish net power.",
    "reading": "The cutaway follows Figures 3A, 3B and 5. The exterior and two beam ports use Figure 3A. Axial section exposes the internals of Figures 7 and 8. Thin layers are enlarged and their colors identify boundaries. The glowing contours and illustrative heating sequence do not come from a plasma simulation.",
    "gaps": [
      "An engineering section that reconciles the coil supports, feedthroughs, cooling paths and vacuum seals with the optional shielding layers.",
      "Measurements of confinement time, stability and losses near the end openings and suspended coils in this geometry.",
      "A full energy balance accounting for magnets, cooling, heating, fuel handling and the proposed recovery of useful heat."
    ],
    "parts": {
      "120": {
        "basis": "unknown",
        "material": "Vacuum shell alloy unspecified",
        "role": "The chamber separates the plasma volume from its surroundings and carries penetrations for heat injectors. The patent treats the blanket material separately.",
        "limit": "The drawing leaves joints, penetrations and the boundary between the vacuum shell and blanket unresolved.",
        "source": "Fig. 3A · ref. 120 · ¶0029",
        "paragraph": 34,
        "sheet": 3
      },
      "130": {
        "basis": "unknown",
        "material": "Center conductor unspecified",
        "role": "The center coil sets part of the field near the vessel midpoint. It shares the axis of the suspended pair.",
        "limit": "The patent permits both external and internal positions. The reconstruction uses the outer position in Figure 5.",
        "source": "Fig. 5 · ref. 130 · ¶0030",
        "paragraph": 35,
        "sheet": 10
      },
      "140": {
        "basis": "option",
        "material": "Superconducting coil option",
        "role": "The two coaxial toroids sit on opposite sides of the midpoint. Their openings connect the central well to the outer regions.",
        "limit": "Figures 4B–E show different counts or spacings. The coloring represents a protective cover around each winding.",
        "source": "Fig. 3B · ref. 140 · ¶0031",
        "paragraph": 36,
        "sheet": 4
      },
      "150": {
        "basis": "unknown",
        "material": "Conductor unspecified",
        "role": "These wider rings would enclose the fields of the suspended pair. The design aims to reduce loss along open magnetic field lines.",
        "limit": "The drawings show alternatives. Neither the number nor the spacing is universal.",
        "source": "Fig. 3A · ref. 150 · ¶0032",
        "paragraph": 37,
        "sheet": 3
      },
      "160": {
        "basis": "unknown",
        "material": "Mirror conductor unspecified",
        "role": "The end pair would reinforce the axial field near each shoulder and reflect some particles back into the chamber.",
        "limit": "The drawing still shows possible end losses. The fraction reflected depends on both field shape and particle motion.",
        "source": "Fig. 5 · ref. 160 · ¶0034",
        "paragraph": 39,
        "sheet": 10
      },
      "170": {
        "basis": "unknown",
        "material": "Injector materials unspecified",
        "role": "Two sloping passages bring heat into the central region. The patent mentions neutral beams. The illustration follows their axes.",
        "limit": "The figures omit the beam sources, neutralizers and beamline services. The external collars are an interpretation.",
        "source": "Fig. 5 · ref. 170 · ¶0036",
        "paragraph": 41,
        "sheet": 10
      },
      "310": {
        "basis": "option",
        "material": "Deuterium and tritium are examples",
        "role": "The filing describes an ionized fuel mixture held by shaped magnetic fields. Its proposed energy output includes heat transferred to the wall.",
        "limit": "A glowing volume cannot establish the temperature, density or energy confinement time needed for net output.",
        "source": "Fig. 5 · ref. 310 · ¶0037",
        "paragraph": 42,
        "sheet": 10
      },
      "510": {
        "basis": "effect",
        "material": "Magnetized plasma boundary",
        "role": "The patent describes a recirculating plasma layer confined by the outer coils. The bright cyan edge traces this proposed boundary.",
        "limit": "This is a field and plasma region. Its thickness, stability and transport would have to be measured.",
        "source": "Fig. 5 · ref. 510 · ¶0053",
        "paragraph": 58,
        "sheet": 10
      },
      "710": {
        "basis": "unknown",
        "material": "Superconducting strands, composition open",
        "role": "The current in the internal winding typically circulates in the opposite sense to the current in the other coil families.",
        "limit": "The drawing omits turn insulation, cable routing, joints and the cooling circuit inside the radiation shields.",
        "source": "Fig. 7 · ref. 710 · ¶0059",
        "paragraph": 64,
        "sheet": 12
      },
      "720": {
        "basis": "option",
        "material": "Tungsten is an example",
        "role": "The inner shield supports the winding and would limit exposure to residual radiation.",
        "limit": "The section gives an example layer. The spectrum, heat deposition and lifetime of this particular assembly remain open.",
        "source": "Fig. 7 · ref. 720 · ¶0059",
        "paragraph": 64,
        "sheet": 12
      },
      "730": {
        "basis": "option",
        "material": "Lithium is an example",
        "role": "The patent places a thin intermediate layer between the inner and outer shields and repeats this reference within the enclosure blanket.",
        "limit": "The enlarged gold stripe indicates placement only. The interfaces and containment details are unresolved.",
        "source": "Fig. 7 · ref. 730 · ¶0060",
        "paragraph": 65,
        "sheet": 12
      },
      "740": {
        "basis": "option",
        "material": "Lithium fluoride and beryllium fluoride mixture (FLiBe) is an option",
        "role": "The outer envelope surrounds the winding and inner shield. The proposed surface can conform to the magnetic field.",
        "limit": "The visible metal-like jacket illustrates the envelope. The drawings leave the salt containment and heat removal system unresolved.",
        "source": "Fig. 7 · ref. 740 · ¶0060",
        "paragraph": 65,
        "sheet": 12
      },
      "750": {
        "basis": "unknown",
        "material": "Stalk material unspecified",
        "role": "Slender supports suspend each toroid inside the vacuum enclosure. The patent acknowledges losses around these structures.",
        "limit": "The route through the blanket, load path, thermal isolation and clearance from field lines need engineering detail.",
        "source": "Fig. 7 · ref. 750 · ¶0058",
        "paragraph": 63,
        "sheet": 12
      },
      "810": {
        "basis": "option",
        "material": "Beryllium or FLiBe examples",
        "role": "The illustrated wall combines three inner portions with thinner intermediate layers. In the proposed cycle the surrounding wall receives heat.",
        "limit": "Figure 8 shows a local section. Its proportions vary along the chamber profile and the filing allows other arrangements.",
        "source": "Fig. 8 · ref. 810 · ¶0062",
        "paragraph": 67,
        "sheet": 13
      },
      "820": {
        "basis": "option",
        "material": "Iron or steel examples",
        "role": "The outer layer surrounds the inner blanket portions. McGuire calls for a material with low activation under irradiation.",
        "limit": "The filing names broad material families. A specific alloy, impurity inventory and exposure history would be needed to assess activation.",
        "source": "Fig. 8 · ref. 820 · ¶0063",
        "paragraph": 68,
        "sheet": 13
      }
    }
  },
  "cohen": {
    "overview": "The Princeton team proposes keeping a hot fusion plasma on closed magnetic paths. Energy from fusion products would heat a second plasma flowing around the core. A magnetic nozzle would direct that stream into space.",
    "reading": "Figure 1 faces left. Figure 60 reverses the drawing, placing the gas box on the left. This model combines the engine cutaway with the field paths of Figure 60 and the wall layers of Figure 27. The coil count follows the illustration. It is not a finalized winding schedule.",
    "gaps": [
      "An integrated layout resolving the antenna access, supports, insulation, coolant return paths and stresses around the nozzle coils.",
      "Measurements of sustained fusion power, losses through the open ends, plasma stability and energy transfer to the propellant.",
      "A calibrated thrust test with mass flow, exhaust direction, wall heating and the electrical demand of the entire engine."
    ],
    "parts": {
      "1": {
        "basis": "named",
        "material": "Deuterium propellant",
        "role": "A pipe from the spacecraft side delivers gas to the upstream chamber. Propellant mass flow would change thrust and exhaust speed.",
        "limit": "The system diagram identifies the gas. It leaves the tubing, valves and feed metering unspecified.",
        "source": "Fig. 1, p. 9 · Fig. 2, p. 12",
        "sheet": 0,
        "paragraph": 1
      },
      "2": {
        "basis": "named",
        "material": "Deuterium gas and plasma",
        "role": "The gas box is the upstream source for the open plasma stream. Ionizing the added gas consumes part of the available power.",
        "limit": "The laboratory gas-puff experiment used hydrogen. It did not reproduce the proposed flight environment.",
        "source": "Fig. 60, p. 93 · §3.4.2, pp. 54–55",
        "sheet": 1,
        "paragraph": 3
      },
      "3": {
        "basis": "unknown",
        "material": "Injector port materials unspecified",
        "role": "The beam path enters the main chamber through an upper port. It represents replenishment of the core fuel separately from the propellant flow.",
        "limit": "The report identifies the fuels but gives no injector cross section or detailed beam delivery method.",
        "source": "Fig. 1, p. 9 · Appendix A, p. 94",
        "sheet": 0,
        "paragraph": 5
      },
      "4": {
        "basis": "unknown",
        "material": "Antenna conductor unspecified",
        "role": "Paired loops produce a rotating magnetic field that would heat particles and drive plasma current. Its polarity changes across the midplane.",
        "limit": "The visible loops represent the field geometry. Their spacing, feeds, matching network and supports are illustrative.",
        "source": "Figs. 60–61, pp. 93–94",
        "sheet": 0,
        "paragraph": 7
      },
      "5": {
        "basis": "option",
        "material": "High-temperature superconducting tape",
        "role": "A sequence of coils would establish the external axial field. Conductor choice affects winding mass, cooling load and tolerance to neutron exposure.",
        "limit": "The report compares several magnet layouts. The twelve visible rings across both banks and the nozzle follow the artwork.",
        "source": "Fig. 1, p. 9 · §3.1, pp. 16–24 · p. 81",
        "sheet": 0,
        "paragraph": 9
      },
      "6": {
        "basis": "option",
        "material": "Lithium hydride, tungsten and a capture layer",
        "role": "The inner layers absorb X-rays and remove heat. A moderator slows neutrons from side reactions before an additional layer captures them.",
        "limit": "The shield thickness varies with location and mission duration. The absorber, first wall and fluid layers are enlarged here.",
        "source": "Figs. 26–27, pp. 40–41 · Table 22, p. 81",
        "sheet": 3,
        "paragraph": 11
      },
      "7": {
        "basis": "named",
        "material": "Deuterium and helium-3 plasma",
        "role": "Plasma current would reverse the central magnetic field. Closed field lines form a compact toroidal region around the axis without a central magnet.",
        "limit": "The light shows the proposed confinement region. Maintaining fusion conditions and stable operation remains a separate test.",
        "source": "Fig. 60, p. 93 · Appendix A, pp. 94–95",
        "sheet": 1,
        "paragraph": 13
      },
      "8": {
        "basis": "named",
        "material": "Cooler plasma from the gas box",
        "role": "The scrape-off layer carries propellant past the hot core on open magnetic field lines. Fast charged products would transfer energy to the passing stream.",
        "limit": "The motion follows a schematic. The actual energy coupling and loss rates depend on the plasma distribution.",
        "source": "Fig. 60, p. 93 · §3.4.3, p. 55",
        "sheet": 1,
        "paragraph": 15
      },
      "9": {
        "basis": "option",
        "material": "Superconducting nozzle windings",
        "role": "The end coils would shape a narrowing and then diverging magnetic field to direct plasma out of the open end.",
        "limit": "The mechanical housing is illustrative. The report identifies high winding stress and leaves plume steering unresolved.",
        "source": "Fig. 60, p. 93 · pp. 32, 81, 84",
        "sheet": 1,
        "paragraph": 17
      },
      "10": {
        "basis": "named",
        "material": "Helium–xenon gas in ceramic passages",
        "role": "Gas channels would collect heat from the wall and shielding. Hot working fluid could deliver some of this heat to a power conversion system.",
        "limit": "Channel depth is exaggerated. Thermal contact, pumping losses and radiation effects require an integrated design.",
        "source": "Fig. 15, p. 26 · Figs. 26–27, pp. 40–41",
        "sheet": 3,
        "paragraph": 19
      },
      "11": {
        "basis": "option",
        "material": "Gas cycle with ceramic turbine option",
        "role": "The proposed Brayton heat engine would turn recovered heat into mechanical work for an electrical generator. A radiator must reject the remaining heat.",
        "limit": "Figure 1 indicates the package location. Radiators and the spacecraft electrical system lie outside the model.",
        "source": "Fig. 2, p. 12 · Fig. 15, p. 26",
        "sheet": 2,
        "paragraph": 21
      },
      "12": {
        "basis": "unknown",
        "material": "Cold distribution line material unspecified",
        "role": "A refrigeration stage removes heat from the superconducting magnets. External lines represent distribution to the individual coil stations.",
        "limit": "The flight design leaves the cold plumbing, actual heat load and number of cryocoolers unresolved.",
        "source": "Fig. 1, p. 9 · §3.1, pp. 28–32",
        "sheet": 0,
        "paragraph": 23
      },
      "13": {
        "basis": "option",
        "material": "Gallium nitride switches and graphite spreader",
        "role": "Switching amplifiers would drive the RF antennas. Relative timing between channels would generate the rotating field.",
        "limit": "The colored housing locates the subsystem. The report studies candidate circuits without specifying the final package.",
        "source": "Fig. 1, p. 9 · Fig. 44, pp. 56–57",
        "sheet": 0,
        "paragraph": 25
      },
      "14": {
        "basis": "unknown",
        "material": "Bus conductor unspecified",
        "role": "The power supply delivers current to the magnet system through a bus. Its route is separate from the antenna cabling.",
        "limit": "A single line identifies this circuit in the model. Current returns, isolation and magnet protection are unresolved.",
        "source": "Fig. 1, p. 9 · §3.7.2, p. 80",
        "sheet": 0,
        "paragraph": 27
      }
    }
  },
  "rostoker": {
    "overview": "Rostoker, Binderbauer, Garate and Bystritskii describe a plasma ring circulating around a long coil. Its current opposes the applied magnetic field near the axis. The resulting closed field lines could help retain charged particles.",
    "reading": "The model combines the chamber in Figure 25 with the tangential feed in Figure 28. The cyan contours adapt Figure 8 to the section. Figure 30 reports measurements from a separate betatron experiment. The fittings, colors, clearances and pacing are illustrative.",
    "gaps": [
      "Sections through the end seals, coil supports, cooling paths and beam ports, including the effect of conducting walls on changing magnetic fields.",
      "Time-resolved magnetic measurements linking beam capture and current growth to the field profile across the full chamber.",
      "Independent measurements of particle loss and plasma stability. Energy recovery would require a complete balance of injection, confinement and auxiliary power."
    ],
    "parts": {
      "80": {
        "basis": "effect",
        "material": "Magnetic field line",
        "role": "Outer field lines extend past the confinement region. Particles following them can reach the ends of the chamber.",
        "limit": "The cyan line illustrates connectivity. The rendering does not predict the amount of escaping plasma.",
        "source": "Fig. 8 · ref. 80 · ¶0078",
        "paragraph": 83,
        "sheet": 3
      },
      "82": {
        "basis": "effect",
        "material": "Magnetic field line",
        "role": "These contours return within the chamber. Field reversal refers to the change in direction across the plasma current layer.",
        "limit": "Line spacing is illustrative. Confinement time also depends on particle orbits, collisions and instability.",
        "source": "Fig. 8 · ref. 82 · ¶0078",
        "paragraph": 83,
        "sheet": 3
      },
      "84": {
        "basis": "effect",
        "material": "Boundary between field regions",
        "role": "This surface separates the closed magnetic contours from lines that extend out of the ends. The cutaway shows its intersection with an axial plane.",
        "limit": "Its actual shape varies with current distribution and external fields. It is a moving magnetic boundary, with no solid wall.",
        "source": "Fig. 8 · ref. 84 · ¶0078",
        "paragraph": 83,
        "sheet": 3
      },
      "305": {
        "basis": "option",
        "material": "Steel or acrylic with flux control",
        "role": "The cylindrical shell defines the vacuum boundary. The authors discuss how wall permeability and induced currents can affect changing fields.",
        "limit": "The acrylic option needs a separate means of limiting flux. The wall grade, seals and magnetic response remain open.",
        "source": "Fig. 25 · ref. 305 · ¶0159",
        "paragraph": 166,
        "sheet": 14
      },
      "310": {
        "basis": "effect",
        "material": "Vacuum or near vacuum",
        "role": "This space between the wall and the center coil holds the plasma. Low background gas density helps limit collisions with neutral atoms.",
        "limit": "The volume shown has illustrative clearances. Pumping ports, gas load and leakage paths require separate analysis.",
        "source": "Fig. 25 · ref. 310 · ¶0156",
        "paragraph": 163,
        "sheet": 14
      },
      "315": {
        "basis": "effect",
        "material": "Geometric reference",
        "role": "The chamber, center coil and external winding packs share this centerline. Axial motion follows it, while circulation wraps around it.",
        "limit": "The axis has no physical thickness. The drawing gives no alignment tolerance between the coil bore and chamber.",
        "source": "Fig. 25 · ref. 315 · ¶0156",
        "paragraph": 163,
        "sheet": 14
      },
      "320": {
        "basis": "unknown",
        "material": "Winding metal unspecified",
        "role": "The central coil changes the magnetic flux through the plasma ring. That changing flux induces an electric field around the ring.",
        "limit": "The source describes parallel windings. The individual turns, terminations and insulation in the cutaway are illustrative.",
        "source": "Fig. 25 · ref. 320 · ¶0156",
        "paragraph": 163,
        "sheet": 14
      },
      "325": {
        "basis": "unknown",
        "material": "Outer conductor unspecified",
        "role": "Windings outside the vessel establish the background field. The field is approximately parallel to the axis near the middle.",
        "limit": "The depicted gaps follow the drawing. A measured field map would be needed to assess uniformity and wall effects.",
        "source": "Fig. 25 · ref. 325 · ¶0157",
        "paragraph": 164,
        "sheet": 14
      },
      "330": {
        "basis": "unknown",
        "material": "End winding material unspecified",
        "role": "The stronger field near each end can reflect some approaching charged particles. Others may pass through the mirror region.",
        "limit": "The double packs follow the drawing. Neither their outline nor the field overlay supplies an end-loss measurement.",
        "source": "Fig. 25 · ref. 330 · ¶0157",
        "paragraph": 164,
        "sheet": 14
      },
      "335": {
        "basis": "named",
        "material": "Circulating plasma ions",
        "role": "The moving ions carry a ring current. Its magnetic field subtracts from the imposed field toward the axis and adds to it farther out.",
        "limit": "Colors show direction and overlap. The simulation does not solve for the density or velocity distribution of the ions.",
        "source": "Fig. 25 · ref. 335 · ¶0160",
        "paragraph": 167,
        "sheet": 14
      },
      "340": {
        "basis": "unknown",
        "material": "Inlet tube material unspecified",
        "role": "Each port delivers a beam tangent to the intended orbit. This alignment gives incoming particles a component of velocity along the circulation.",
        "limit": "The source permits multiple ports. Their external flanges and the spacing of the three modeled inlets are inferred.",
        "source": "Fig. 25 · ref. 340 · ¶0160",
        "paragraph": 167,
        "sheet": 14
      },
      "345": {
        "basis": "unknown",
        "material": "Emitter body material unspecified",
        "role": "The sources introduce lower-energy plasma toward the axial center of the chamber. The seed layer provides a medium for beam capture.",
        "limit": "The right-end layout follows Figure 25. The number of sources around the hidden circumference is an interpretation.",
        "source": "Fig. 25 · ref. 345 · ¶0161",
        "paragraph": 168,
        "sheet": 14
      },
      "350": {
        "basis": "named",
        "material": "Ion beam neutralized with electrons",
        "role": "The authors propose that contact with the plasma drains the incoming beam’s polarization. Its ions would then turn into the circulating ring.",
        "limit": "The amber pulses identify the path. Tests would need to distinguish captured ions from scattered particles.",
        "source": "Figs. 26–27 · ref. 350 · ¶0168",
        "paragraph": 176,
        "sheet": 14
      }
    }
  },
  "slough": {
    "overview": "John Slough proposes making each metal liner do two jobs. Magnetic forces drive it inward to compress a magnetized plasma. The heated metal would then expand as propellant through a magnetic nozzle.",
    "reading": "Figure 16 follows one pulse from left to right. The three hoops move inward and downstream. Their thickness, speed, spacing and colors are illustrative. Figure 17 shows a different test assembly. Keep on repeats the pulse and assumes fresh hoops each time.",
    "gaps": [
      "An integrated design for foil replacement, waste removal and timing over many pulses. The drawing omits the reload system.",
      "Measurements linking target position, foil convergence, plasma compression and the energy absorbed by the liner during the same pulse.",
      "An impulse measurement and energy balance that include the magnetic drivers, electrical recovery, propellant use, cooling and nozzle losses."
    ],
    "parts": {
      "206": {
        "basis": "option",
        "material": "Metal hoops, including a lithium proposal",
        "role": "The hoops are consumable material. They would compress the plasma and then supply the mass expelled from the nozzle.",
        "limit": "Paragraph 0120 discusses lithium in propulsion. Paragraph 0123 describes aluminum in a different example. The model uses a neutral metal finish.",
        "source": "Fig. 16a · ref. 206 · ¶0114",
        "paragraph": 118,
        "sheet": 10
      },
      "708": {
        "basis": "option",
        "material": "7075 aluminum in a related example",
        "role": "Three inclined drivers induce currents in the metal hoops. The magnetic interaction would accelerate them toward the throat.",
        "limit": "Paragraph 0122 discusses aluminum plate for Figure 17. The propulsion drawing leaves conductor construction open.",
        "source": "Fig. 16a · ref. 708 · ¶0114",
        "paragraph": 118,
        "sheet": 10
      },
      "1602": {
        "basis": "effect",
        "material": "Field-reversed plasma region",
        "role": "A compact region of plasma carries trapped magnetic flux toward the throat. The design relies on that region remaining coherent during translation.",
        "limit": "The blue oval shows the intended position. Its brightness does not measure temperature, density or confinement time.",
        "source": "Fig. 16a · ref. 1602 · ¶0114",
        "paragraph": 118,
        "sheet": 10
      },
      "1604": {
        "basis": "unknown",
        "material": "Thruster wall material unspecified",
        "role": "The expanded chamber accommodates the metal hoops and provides space for them to collapse toward the moving target.",
        "limit": "Figure 17 discusses fused silica for another assembly. The flight concept needs its own wall, load and thermal assessment.",
        "source": "Fig. 16a · ref. 1604 · ¶0114",
        "paragraph": 118,
        "sheet": 10
      },
      "1606": {
        "basis": "unknown",
        "material": "Launch winding metal unspecified",
        "role": "The inlet windings supply the changing field that transports the plasma target from its formation chamber toward the right.",
        "limit": "The source leaves the winding cross section, magnetic coupling and current leads unresolved in this schematic.",
        "source": "Fig. 16a · ref. 1606 · ¶0114",
        "paragraph": 118,
        "sheet": 10
      },
      "1608": {
        "basis": "effect",
        "material": "Narrowest passage",
        "role": "The plasma slows near the constriction. The metal liner would close around the plasma at approximately the same location.",
        "limit": "This is a geometric feature. The drawing leaves the clearance for motion, wall erosion and timing errors unresolved.",
        "source": "Fig. 16b · ref. 1608 · ¶0115",
        "paragraph": 119,
        "sheet": 10
      },
      "1610": {
        "basis": "named",
        "material": "Converging liner metal",
        "role": "The moving rings appear as curved segments in an axial cut. They must reach the same region as the target while retaining a suitable shape.",
        "limit": "The smooth convergence is a kinematic illustration. It omits unequal deformation, fragmentation and losses.",
        "source": "Fig. 16b–c · ref. 1610 · ¶0116",
        "paragraph": 120,
        "sheet": 10
      },
      "1612": {
        "basis": "named",
        "material": "Compressed liner metal",
        "role": "The converging metal would surround the plasma briefly, compressing the target and receiving its energy.",
        "limit": "Energy deposition depends on plasma behavior, losses and shell coverage. The flash only identifies the proposed event.",
        "source": "Fig. 16c · ref. 1612 · ¶0116",
        "paragraph": 120,
        "sheet": 10
      },
      "1614": {
        "basis": "unknown",
        "material": "Auxiliary coil metal unspecified",
        "role": "An additional coil around the throat would help contain the compressed metal blanket during the proposed heating interval.",
        "limit": "The patent presents it as optional. The mounting interface, heat transfer and mechanical loads remain unspecified.",
        "source": "Fig. 16c · ref. 1614 · ¶0116",
        "paragraph": 120,
        "sheet": 10
      },
      "1616": {
        "basis": "named",
        "material": "Vaporized and ionized liner material",
        "role": "The concept turns the hot blanket into expanding propellant. Charged material would interact with the diverging magnetic field.",
        "limit": "The drawing supplies no measured impulse or repeated firing record for this assembly. Plume color and speed are illustrative.",
        "source": "Fig. 16d · ref. 1616 · ¶0117",
        "paragraph": 121,
        "sheet": 10
      },
      "1618": {
        "basis": "unknown",
        "material": "Field winding metal unspecified",
        "role": "Windings on a widening cone shape the field around the exhaust. The inventors also propose recovering some electrical energy during expansion.",
        "limit": "The drawing specifies neither the winding stack nor a validated energy-recovery circuit. The amber bands are a visual convention.",
        "source": "Fig. 16d · ref. 1618 · ¶0117",
        "paragraph": 121,
        "sheet": 10
      },
      "1620": {
        "basis": "effect",
        "material": "Field-guided exhaust aperture",
        "role": "The magnetic nozzle redirects expanding charged particles into an axial exhaust. The opening identifies the exit plane.",
        "limit": "Field geometry, plasma detachment and thermal loads would need direct measurement. The dark inner liner is an inferred support surface.",
        "source": "Fig. 16d · ref. 1620 · ¶0117",
        "paragraph": 121,
        "sheet": 10
      }
    }
  },
  "vera": {
    "overview": "White and colleagues propose sampling a line of pillars inside parallel plates. Their model predicts a brief voltage when an instrument connects. They report fabrication trials and numerical work. The curve shown here is a prediction.",
    "reading": "Figure 1 places three horizontal pillars on each pickup spine. Each cell shares the same input. The model enlarges the 4 µm gap relative to the 40 µm walls and combines the circuit with one of the trial fabrication routes. It shows three representative cells.",
    "gaps": [
      "Measured gap, pillar alignment, surface roughness and film continuity across the array.",
      "A complete input circuit with measured leakage, capacitance and switching transients.",
      "Repeatable blinded comparisons with control structures under matched electrical and thermal conditions."
    ],
    "parts": {
      "1": {
        "basis": "option",
        "material": "Printed SU-8 2025 polymer in one trial",
        "role": "A square wall sets the first boundary. The study describes a target side length of about 40 µm.",
        "limit": "The printed structures are test samples. The publication leaves the final array dimensions and plate thickness open.",
        "source": "Fig. 1 and Section 1 · printed walls",
        "paragraph": 1,
        "sheet": 0
      },
      "2": {
        "basis": "option",
        "material": "Printed SU-8 or an etched wafer structure",
        "role": "This grounded wall faces the first across a nominal 4 µm gap. Removing part of it reveals the three stacked rods.",
        "limit": "The authors also report a separate etched trial without finished pillars. These manufacturing routes are distinct.",
        "source": "Figs. 1–2 · opposed plates",
        "paragraph": 3,
        "sheet": 0
      },
      "3": {
        "basis": "named",
        "material": "Silver on the cured print",
        "role": "The printed trial uses a silver coating to create conducting surfaces over the cured polymer.",
        "limit": "The drawing omits film thickness and electrical continuity data. The cutaway exaggerates the edge of the film.",
        "source": "Section 1 · plating before Fig. 2",
        "paragraph": 5,
        "sheet": 0
      },
      "4": {
        "basis": "option",
        "material": "Possible silver-coated polymer",
        "role": "Three horizontal rods sit between the wall faces. The paper gives an expected diameter of about 1 µm.",
        "limit": "The finish represents the printed trial route. The paper examines whether the pillars themselves disturb the distribution being probed.",
        "source": "Fig. 1 · mid-plane pillars",
        "paragraph": 7,
        "sheet": 0
      },
      "5": {
        "basis": "unknown",
        "material": "Pickup connection unspecified",
        "role": "The upright spine connects the three rods in a set. It remains isolated from the grounded walls.",
        "limit": "The drawing gives the topology. Joining process, contact resistance and parasitic coupling remain open.",
        "source": "Fig. 1 · pillar channel",
        "paragraph": 9,
        "sheet": 0
      },
      "6": {
        "basis": "unknown",
        "material": "Carrier insulation unspecified",
        "role": "A modeled platform supports three representative cavities and separates the ground contacts from a backing layer.",
        "limit": "The authors describe wafer trials but leave the final support package open. Its pads and dimensions are illustrative.",
        "source": "Fig. 1 · modeled carrier",
        "paragraph": 11,
        "sheet": 0
      },
      "7": {
        "basis": "unknown",
        "material": "Ground conductor unspecified",
        "role": "The front rail connects the six wall electrodes to one instrument reference.",
        "limit": "The paper shows individual ground symbols. Trace resistance, capacitance and the actual current return path remain unresolved.",
        "source": "Fig. 1 · ground symbols",
        "paragraph": 13,
        "sheet": 0
      },
      "8": {
        "basis": "unknown",
        "material": "Signal bus conductor unspecified",
        "role": "A common line links each pillar channel to the high-impedance input. The upper bar represents this line.",
        "limit": "Its shape and thickness are illustrative. Additional cells change both the signal path and the input capacitance.",
        "source": "Fig. 1 · array connections",
        "paragraph": 15,
        "sheet": 0
      },
      "9": {
        "basis": "unknown",
        "material": "Cable conductors unspecified",
        "role": "The signal lead and modeled return carry the measurement to the scope. Highlights identify their routes.",
        "limit": "The drawing gives no cable length, dielectric, shielding or switching arrangement. Any of these could affect a transient.",
        "source": "Fig. 1 · scope connection",
        "paragraph": 17,
        "sheet": 0
      },
      "10": {
        "basis": "unknown",
        "material": "Scope enclosure unspecified",
        "role": "A high-impedance oscilloscope would display a transient on connection. The sweep illustrates the proposed response.",
        "limit": "The paper gives a prediction for the illustrated gap. Establishing a signal requires controls for contact potentials, pickup and charging.",
        "source": "Section 1 and Fig. 1 · oscilloscope",
        "paragraph": 19,
        "sheet": 0
      }
    }
  },
  "davis": {
    "overview": "Davis and Puthoff propose using an optical resonator to generate squeezed light. A mirror system would then attempt to steer brief intervals of differing field energy density into separate paths. Their drawing shows a proposal.",
    "reading": "Read Figure 3 from left to right. The crystal and coatings follow the text on p. 1368. The mirror blades follow the radial sketch. The bench and drive are illustrative. Colored markers replay the authors’ hypothesis without simulating a quantum state.",
    "gaps": [
      "Optical spectra, nonlinear coupling, end-surface reflectivity and measured squeezing.",
      "A credible timing model showing how steering could resolve intervals on a femtosecond scale.",
      "Independent measurements of the local field and the energy balance of the full apparatus."
    ],
    "parts": {
      "1": {
        "basis": "unknown",
        "material": "Laser gain medium unspecified",
        "role": "The source would supply short pump pulses to the resonator. One illustrated head represents the array described in the text.",
        "limit": "The drawing gives no gain medium, tuned spectrum or demonstrated coupling to this crystal.",
        "source": "p. 1368 and Fig. 3 · laser",
        "paragraph": 1,
        "sheet": 0
      },
      "2": {
        "basis": "unknown",
        "material": "Output collar material unspecified",
        "role": "A modeled port locates the common optical axis between the laser and the resonator.",
        "limit": "The drawing combines source and resonator into one symbol. The separate housing and collar illustrate their relationship.",
        "source": "Fig. 3 · modeled source output",
        "paragraph": 3,
        "sheet": 0
      },
      "3": {
        "basis": "named",
        "material": "Lithium niobate crystal",
        "role": "The cylindrical resonator uses nonlinear optical response to couple the pump to a lower-frequency field.",
        "limit": "The proposed setup gives no demonstrated squeezing level. Cut surfaces and violet tint serve only to identify the crystal.",
        "source": "p. 1368 · nonlinear resonator",
        "paragraph": 5,
        "sheet": 0
      },
      "4": {
        "basis": "named",
        "material": "Silvered crystal end",
        "role": "The rounded coating represents a reflective cavity boundary at the pump end of the cylinder.",
        "limit": "The source omits the optical transmission needed to admit the pump. The thickness and sag are illustrative.",
        "source": "p. 1368 · rounded input end",
        "paragraph": 7,
        "sheet": 0
      },
      "5": {
        "basis": "named",
        "material": "Silvered crystal end",
        "role": "The far end would return light into the resonator while allowing the desired output to reach the mirrors.",
        "limit": "A reflective end still requires a defined way to extract light. The paper supplies no measured output spectrum or transmission.",
        "source": "p. 1368 · output end",
        "paragraph": 9,
        "sheet": 0
      },
      "6": {
        "basis": "unknown",
        "material": "Optical fixture alloy unspecified",
        "role": "Two retaining bands and a saddle illustrate a mount for the crystal.",
        "limit": "Contact stress and temperature can alter optical behavior. Neither the supports nor their loads are specified.",
        "source": "Fig. 3 · modeled cavity support",
        "paragraph": 11,
        "sheet": 0
      },
      "7": {
        "basis": "unknown",
        "material": "Mirror coating unspecified",
        "role": "Rotating reflective faces would attempt to steer successive parts of the field toward different paths.",
        "limit": "The sketch exaggerates the angular split. The paper gives no experimental verification of energy sorting.",
        "source": "pp. 1368–69 and Fig. 3 · mirrors",
        "paragraph": 13,
        "sheet": 0
      },
      "8": {
        "basis": "unknown",
        "material": "Spindle material unspecified",
        "role": "The spindle sets an axis for the mirror assembly in a mechanical interpretation of Figure 3.",
        "limit": "The bearing, mass distribution and attainable speed are unknown. The graphic cannot establish mechanical feasibility.",
        "source": "Fig. 3 · modeled spindle",
        "paragraph": 15,
        "sheet": 0
      },
      "9": {
        "basis": "unknown",
        "material": "Post material unspecified",
        "role": "The visible posts set the optical height. A support behind the redirector carries the illustrated drive case.",
        "limit": "Alignment, thermal drift, vibration and synchronization limits remain open. The posts and drive are modeling choices.",
        "source": "Fig. 3 · modeled supports",
        "paragraph": 17,
        "sheet": 0
      },
      "10": {
        "basis": "unknown",
        "material": "Bench surface unspecified",
        "role": "The table provides one alignment reference for the illustrated source, crystal and rotating assembly.",
        "limit": "Figure 3 omits a table. The visual mounting grid and feet carry no dimensional or isolation specification.",
        "source": "Fig. 3 · modeled optical table",
        "paragraph": 19,
        "sheet": 0
      }
    }
  },
  "rueda": {
    "overview": "Rueda and Haisch propose weighing a cold, closed microwave resonator and comparing it with its separated walls. They predict a mass excess for the assembled cavity. Their paper presents an idealized test without a reported measurement.",
    "reading": "The paper describes a rectangular cavity and a precision balance. The model adds a removable lid, six faces, a pan and a status display. The luminous mesh illustrates a mode. It is invisible in a real cavity.",
    "gaps": [
      "Internal dimensions, surface losses and a material model for the conducting walls at low temperature.",
      "A weighing protocol controlling temperature, adsorbed gas, handling, static charge and all added fasteners.",
      "A quantitative prediction with a defensible frequency cutoff, an uncertainty budget and independent controls for conventional energy changes."
    ],
    "parts": {
      "1": {
        "basis": "named",
        "material": "Conducting metal, grade unspecified",
        "role": "Completes the conducting enclosure in the first weighing.",
        "limit": "The paper gives no joint geometry. Screw heads and the metallic finish are illustrative.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 1,
        "sheet": 0
      },
      "2": {
        "basis": "named",
        "material": "Conducting metal, grade unspecified",
        "role": "Sets one boundary of the resonant volume opposite the front conductor.",
        "limit": "Surface resistivity and the finish at low temperature remain unspecified.",
        "source": "Mode discussion · pp. 8–9",
        "paragraph": 3,
        "sheet": 0
      },
      "3": {
        "basis": "named",
        "material": "Conducting metal, grade unspecified",
        "role": "Two end faces bound the longest dimension of this idealized rectangular cavity.",
        "limit": "No dimensions or tolerances appear in the test proposal.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 5,
        "sheet": 0
      },
      "4": {
        "basis": "named",
        "material": "Conducting metal, grade unspecified",
        "role": "Closes the front of the resonator. Its displayed opening exposes the mode pattern.",
        "limit": "The full closed cavity is the object in the first weighing. A permanent viewing slot would change its modes.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 7,
        "sheet": 0
      },
      "5": {
        "basis": "named",
        "material": "Conducting metal, grade unspecified",
        "role": "Completes the lower boundary and rests on the instrument.",
        "limit": "A real comparison would need to control contact stress, thermal gradients and surface films.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 9,
        "sheet": 0
      },
      "6": {
        "basis": "effect",
        "material": "Electromagnetic cavity mode",
        "role": "The conducting boundaries restrict possible field patterns. Color encodes the phase of one example.",
        "limit": "The picture omits most modes. A classical oscillating mesh cannot show the quantum vacuum directly.",
        "source": "Eqs. 15–21 · pp. 8–9",
        "paragraph": 11,
        "sheet": 0
      },
      "7": {
        "basis": "unknown",
        "material": "Weighing platform",
        "role": "Supports the complete cavity and then each wall in a matched sequence.",
        "limit": "The instrument must account for handling and contamination between weighings.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 13,
        "sheet": 0
      },
      "8": {
        "basis": "unknown",
        "material": "Load transfer member",
        "role": "Carries force to the weighing mechanism inside the case.",
        "limit": "The transfer stiffness, temperature dependence and sensing principle need definition.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 15,
        "sheet": 0
      },
      "9": {
        "basis": "unknown",
        "material": "Comparator housing",
        "role": "Separates the measuring element from the support bed.",
        "limit": "The rendering omits the cryogenic environment and the balance internals. The housing is illustrative.",
        "source": "Rueda & Haisch · p. 9",
        "paragraph": 17,
        "sheet": 0
      },
      "10": {
        "basis": "unknown",
        "material": "Readout electronics carrier",
        "role": "Reports which step the animation is illustrating.",
        "limit": "This display gives no mass reading. A measurement would require calibration and a separate uncertainty analysis.",
        "source": "Test limits · pp. 9–10",
        "paragraph": 19,
        "sheet": 0
      }
    }
  }
};
