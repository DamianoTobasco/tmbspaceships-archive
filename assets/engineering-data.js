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
  }
};
