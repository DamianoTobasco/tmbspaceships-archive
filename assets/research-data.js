/* The papers below report on other systems. Keep each link with the finding
 * it supports. The proposals and evidence gaps refer to the archive designs. */
window.ResearchData = {
  "tmb-pump": {
    "question": "How much input energy could the screens recover?",
    "established": [
      {
        "text": "When an atom loses an electron, a positive ion remains. The amber tracers illustrate incoming gas. The drawing gives no measurement of the fraction already ionized.",
        "source": "US Department of Energy · Plasma",
        "url": "https://www.energy.gov/science/doe-explainsplasma"
      }
    ],
    "experimental": [
      {
        "text": "NIST measured ion current at an electrode in an argon plasma. Two electrical models gave inaccurate estimates of that current.",
        "source": "NIST · Ion current measurements",
        "url": "https://www.nist.gov/publications/measuring-ion-current-high-density-plasmas-using-radio-frequency-current-and-voltage"
      }
    ],
    "conjecture": "The sketch proposes collecting power from alternating screens as the piston moves. A current reading alone would leave the energy balance unknown.",
    "evidence": "The missing comparison is energy delivered to a load versus energy supplied to the drive, ionizer, microwave source and auxiliaries over the same cycle."
  },
  "tmb-craft": {
    "question": "Can a layer of electrons hold plasma around the entire hull?",
    "established": [
      {
        "text": "A charged surface can attract electrons and repel ions, or vice versa. The nearby region where it affects particle motion is called a sheath.",
        "source": "NASA · Plasma sheaths, §5.1.1",
        "url": "https://standards.nasa.gov/sites/default/files/standards/NASA/A/0/nasa-hdbk-4006a.pdf#page=25"
      }
    ],
    "experimental": [
      {
        "text": "University of Iowa researchers measured ion fluctuations near a laboratory electrode. The fluctuations covered a larger volume when the sheath was rich in electrons.",
        "source": "Hood and colleagues · Plasma boundaries",
        "url": "https://www.osti.gov/servlets/purl/1803000#page=2"
      }
    ],
    "conjecture": "The poster goes further by proposing an outer sheet of electrons that would confine plasma around the craft and change shape to steer it.",
    "evidence": "A local sheath could explain changes close to the skin. The broader claim needs evidence of a separate, persistent boundary and a net force linked to its motion."
  },
  "tmb-bubble": {
    "question": "Would the hull rise through buoyancy or through moving air?",
    "established": [
      {
        "text": "A balloon rises when the air it displaces weighs more than the entire balloon system. A buoyancy calculation for this craft would include the battery and electronics.",
        "source": "NASA · Scientific balloon flight",
        "url": "https://www.nasa.gov/scientificballoons/faqs/"
      }
    ],
    "experimental": [
      {
        "text": "MIT flew a fixed-wing aircraft using ionic wind. Ions transferred momentum to surrounding air molecules, producing forward thrust.",
        "source": "MIT · Ionic wind flight",
        "url": "https://news.mit.edu/2018/first-ionic-wind-plane-no-moving-parts-1121"
      }
    ],
    "conjecture": "The diagram attributes lift and steering to a low-pressure region around the hull. The luminous boundary illustrates that proposal.",
    "evidence": "Pressure, airflow and force data from the same observation could reveal whether displaced air accounts for the lift or a downward air current is present."
  },
  "tmb-mod": {
    "question": "Do the three colors correspond to distinct regions of charge?",
    "established": [
      {
        "text": "A hot surface can release electrons through thermionic emission. That explains a possible electron source at the antenna, while their distribution in the gas remains unknown.",
        "source": "US Department of Energy · Thermionic emission",
        "url": "https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL1.pdf#page=48"
      }
    ],
    "experimental": [
      {
        "text": "In an argon jet, researchers varied the microwave power over time. The visible plume changed length or width even at the same average power.",
        "source": "Hnilica and Kudrle · Argon plasma jets",
        "url": "https://doi.org/10.1088/0022-3727/47/8/085204"
      }
    ],
    "conjecture": "The sketch assigns control to a moving diaphragm and divides the plume into electron-rich, mixed and ion-rich regions. The model colors follow those labels.",
    "evidence": "The crucial evidence would be separate maps of electron and ion density aligned with diaphragm motion. A change in brightness alone leaves the local charge unresolved."
  },
  "tmb-reactor": {
    "question": "Could the proposed fusion products produce sustained thrust?",
    "established": [
      {
        "text": "Magnetic fields can confine charged particles in a plasma. A propulsion system also needs particles to leave in a preferred direction.",
        "source": "US Department of Energy · Plasma confinement",
        "url": "https://www.energy.gov/science/doe-explainsplasma-confinement"
      }
    ],
    "experimental": [
      {
        "text": "Researchers reported creating and sustaining a field-reversed plasma in the C-2W experiment.",
        "source": "Nature Communications · Field reversal",
        "url": "https://www.nature.com/articles/s41467-025-58849-5"
      },
      {
        "text": "A separate team at Japan’s Large Helical Device detected energetic helium nuclei from proton–boron fusion.",
        "source": "NIFS · Proton–boron measurements",
        "url": "https://www-lhd.nifs.ac.jp/pub/Science_en/Paper_NC14-955.html"
      }
    ],
    "conjecture": "The archive illustration combines these ideas with an expanding magnetic nozzle. The two experiments studied separate machines.",
    "evidence": "A propulsion claim needs measurements of exhaust momentum and thrust from the same system, alongside its total power demand and heat losses."
  },
  "craft": {
    "question": "Does exciting the hull change its inertia?",
    "established": [
      {
        "text": "The shape of a metal cavity can reinforce electromagnetic waves at resonance. In accelerators, charged particles passing through the field gain energy.",
        "source": "CERN · Radiofrequency cavities",
        "url": "https://home.cern/science/engineering/accelerating-radiofrequency-cavities"
      }
    ],
    "experimental": [
      {
        "text": "In experiments on the EMDrive, a different microwave cavity, researchers traced apparent thrust to errors including thermal stress on the balance. They found no anomalous thrust after correcting for these effects.",
        "source": "TU Dresden · Cavity thrust measurements",
        "url": "https://tu-dresden.de/ing/maschinenwesen/ilr/rfs/ressourcen/dateien/forschung/folder-2007-08-21-5231434330/ag_raumfahrtantriebe/IAC-Thrust-Measurements-of-Microwave-Superconducting-and-Laser-Type-EMDrives.pdf?lang=de#page=1"
      }
    ],
    "conjecture": "Pais links vibration of the outer wall to a reduction in inertia. The glowing region outside the hull represents the proposed effect.",
    "evidence": "The key distinction is between a change in acceleration under the same applied force and a shift in the instrument reading caused by heating or vibration."
  },
  "heem": {
    "question": "How strong would the field outside the spinning shell be?",
    "established": [
      {
        "text": "Moving electric charge produces a magnetic field. Here, the shell would carry charge as it rotates around the central support.",
        "source": "NASA · Electromagnetic fields",
        "url": "https://ntrs.nasa.gov/api/citations/20240000062/downloads/Maxwell%20Equations-3.pdf#page=3"
      }
    ],
    "experimental": [
      {
        "text": "Henry Rowland observed a magnetic needle deflect as the charge on a spinning disk changed. He also found a separate magnetic effect from the rotating shaft.",
        "source": "H. A. Rowland · Rotating charged disk",
        "url": "https://ajsonline.org/article/63281.pdf#page=2"
      }
    ],
    "conjecture": "The patent proposes that combining rotation with shell vibration would produce an exceptionally intense outward field. The expanding bands illustrate that prediction.",
    "evidence": "Field measurements at known distances would need to separate effects of the shell, the motor and the charge generators. The drawing supplies no such comparison."
  },
  "rtsc": {
    "question": "Would the wire become superconducting at room temperature?",
    "established": [
      {
        "text": "A piezoelectric material can change shape under an applied voltage. That can account for motion in the coating.",
        "source": "NIST · Piezoelectric behavior",
        "url": "https://www.nist.gov/news-events/news/2008/05/disorder-enables-extreme-sensitivity-piezoelectric-materials"
      },
      {
        "text": "A superconducting state can carry direct current without resistance and expel magnetic fields as the material enters that state.",
        "source": "US Department of Energy · Superconductivity",
        "url": "https://www.energy.gov/science/doe-explainssuperconductivity"
      }
    ],
    "experimental": [
      {
        "text": "Researchers reported zero resistance in lanthanum hydride under extreme pressure and below room temperature. That material and environment differ from the coated wire.",
        "source": "Drozdov and colleagues · Lanthanum hydride",
        "url": "https://www.nature.com/articles/s41586-019-1201-8"
      }
    ],
    "conjecture": "The filing predicts a supercurrent at the boundary between the core and coating when the wire vibrates. The cyan highlight marks this proposed path.",
    "evidence": "The claim needs independent evidence of vanishing resistance and magnetic field expulsion in the same wire, with the drive coil’s own magnetic response accounted for."
  },
  "fusion": {
    "question": "Could the four cones confine plasma and yield net energy?",
    "established": [
      {
        "text": "Magnetic fields can keep hot plasma away from chamber walls. Confinement depends on how the field guides the charged particles.",
        "source": "US Department of Energy · Plasma confinement",
        "url": "https://www.energy.gov/science/doe-explainsplasma-confinement"
      },
      {
        "text": "Plasma gain compares fusion power with power used to heat the plasma. A whole-machine energy balance also includes other power demands.",
        "source": "ITER · What fusion gain measures",
        "url": "https://www.iter.org/faqs?thematic=68"
      }
    ],
    "experimental": [
      {
        "text": "The Joint European Torus produced fusion energy in a ring-shaped plasma confined by magnets. Its geometry and field source differ from the four rotating cones here.",
        "source": "UK Atomic Energy Authority · JET results",
        "url": "https://www.gov.uk/government/news/jets-final-tritium-experiments-yield-new-fusion-energy-record"
      }
    ],
    "conjecture": "The application predicts that the charged cones could compress the central plasma enough for a net energy gain. The central glow illustrates the claim.",
    "evidence": "The filing lacks a measured field map, confinement history and energy balance for one run, including the drives, plasma heating and cooling."
  },
  "hfgw": {
    "question": "Could the wedges generate a detectable gravitational signal?",
    "established": [
      {
        "text": "Accelerating masses can produce gravitational waves. LIGO explains that ordinary moving objects on Earth generate signals far too weak for its instruments.",
        "source": "LIGO Laboratory · Wave sources",
        "url": "https://www.ligo.caltech.edu/page/gw-sources"
      }
    ],
    "experimental": [
      {
        "text": "Two LIGO observatories recorded the signal from a pair of merging black holes. Their measurements confirmed an astronomical source of gravitational waves.",
        "source": "LIGO and Virgo · GW150914",
        "url": "https://ligo.org/detections/gw150914/"
      }
    ],
    "conjecture": "The patent proposes that fields from the vibrating shell and the two rotating cavities could generate high-frequency gravitational waves. Gold ripples visualize that conjecture.",
    "evidence": "The key evidence would be a reproducible strain signal distinguishable from acoustic vibration, electromagnetic pickup and mechanical coupling to the drive."
  },
  "volfson": {
    "question": "Would the rotating shield produce thrust in vacuum?",
    "established": [
      {
        "text": "A superconductor can expel a magnetic field from its interior under suitable conditions. This is the Meissner effect. It describes magnetic shielding.",
        "source": "US Department of Energy · Superconductivity",
        "url": "https://www.energy.gov/sites/default/files/2023-09/2022%20CABLE%20Workshop%20Report_final_compliant_V2.pdf#page=61"
      }
    ],
    "experimental": [
      {
        "text": "Noever and colleagues tested superconducting disks in a rotating magnetic field. They detected no corresponding gravity change within the sensitivity of their instrument. Their setup differed from the spacecraft.",
        "source": "NASA · Superconducting disk measurements",
        "url": "https://ntrs.nasa.gov/citations/19990019627"
      }
    ],
    "conjecture": "Volfson proposes that rotation relative to the field generators lowers vacuum pressure ahead of the vehicle. The attraction toward that region would have to accelerate the entire craft.",
    "evidence": "Measure the force on the complete assembly in vacuum, including controls for magnetic coupling to its surroundings, vibration, outgassing and heat. An independent gravity measurement would test the proposed cause."
  },
  "haisch": {
    "question": "Could the gas deliver more energy than the loop consumes?",
    "established": [
      {
        "text": "Closely spaced conducting surfaces change the electromagnetic modes available between them. The resulting Casimir force has been measured. Recovering energy from a repeating cycle raises a separate question.",
        "source": "NIST · Quantum vacuum forces",
        "url": "https://www.nist.gov/news-events/news/2013/02/calculating-quantum-vacuum-forces-nanostructures"
      }
    ],
    "experimental": [
      {
        "text": "Dmitriyeva and Moddel passed gases through porous membranes and detected infrared radiation. The experiment left the origin of the signal unresolved.",
        "source": "Dmitriyeva & Moddel · Gas flow experiments",
        "url": "https://www.colorado.edu/faculty/moddel/media/59#page=5"
      }
    ],
    "conjecture": "Haisch and Moddel propose that atoms release energy on entering a cavity and regain it from the surrounding vacuum after exit. The collector would capture the energy released on each pass.",
    "evidence": "Compare heat and electrical output with pump work, stored gas energy and environmental heat over repeated cycles. Matched membranes with different optical properties could help separate cavity effects from ordinary gas flow."
  },
  "tajmar": {
    "question": "Could a rotating superconducting ring amplify frame dragging?",
    "established": [
      {
        "text": "Gravity Probe B measured a tiny change in gyroscope orientation consistent with general relativity. The rotating mass responsible for that frame dragging was Earth.",
        "source": "NASA · Gravity Probe B results",
        "url": "https://www.nasa.gov/image-article/results-implications/"
      }
    ],
    "experimental": [
      {
        "text": "In 2006 ESA described preliminary signals near an accelerating superconducting ring and called for further verification.",
        "source": "ESA · Rotating ring study",
        "url": "https://www.esa.int/Enabling_Support/Preparing_for_the_Future/Discovery_and_Preparation/Towards_a_new_test_of_general_relativity"
      },
      {
        "text": "In a later related study, Tajmar found no anomalous gyroscope signal above three times the noise level near rotating niobium or helium.",
        "source": "Tajmar · Follow-up measurements",
        "url": "https://tu-dresden.de/ing/maschinenwesen/ilr/rfs/ressourcen/dateien/forschung/folder-2007-08-21-5231434330/ag_raumfahrtantriebe/FrameDraggingIOP.pdf?lang=de"
      }
    ],
    "conjecture": "The application proposes that a superconducting ring rotating about two axes could generate a controllable gravitational field. The studies above investigated related effects in different apparatus.",
    "evidence": "Compare an isolated test mass and a gyroscope against controls as the material changes superconducting state. A repeatable signal must be separable from mechanical vibration, magnetic pickup and thermal drift."
  },
  "white": {
    "question": "Can the antenna supply sustained power to a load?",
    "established": [
      {
        "text": "A Kelvin probe maps the contact potential difference between its tip and a surface. A voltage map alone does not establish how much current a cell can sustain.",
        "source": "NIST · Kelvin probe force microscopy",
        "url": "https://www.nist.gov/mml/mmsd/nanomechanical/kelvin-probe-force-microscopy-developments-and-applications"
      }
    ],
    "experimental": [
      {
        "text": "Two teams mapped local voltage differences on the same gold-coated surface used in a Casimir force experiment. They used those maps to estimate how much ordinary electrostatic forces might contribute.",
        "source": "Behunin et al. · Surface potential measurements",
        "url": "https://arxiv.org/abs/1407.3741"
      }
    ],
    "conjecture": "White attributes a voltage between the antenna and nearby walls to the Casimir effect. The patent includes a microscope image and potential measurements. Identifying the energy source requires a separate test.",
    "evidence": "Measure voltage and current together across a known load for long enough to exclude discharge of stored charge. Compare with matched devices and track stray electrical pickup, contact potentials and temperature differences."
  },
  "mcguire": {
    "question": "Could three magnetic wells retain enough plasma for net power?",
    "established": [
      {
        "text": "A magnetic field bends the paths of charged particles in a plasma. Heat and particles can still escape, so the duration of confinement matters as much as the initial heating.",
        "source": "US Department of Energy · Plasma confinement",
        "url": "https://www.energy.gov/science/doe-explainsplasma-confinement"
      }
    ],
    "experimental": [
      {
        "text": "Park and colleagues reported improved confinement of energetic electrons in a different cusp experiment when the plasma pressure approached the magnetic pressure. Their study concerned a Polywell configuration.",
        "source": "Park et al. · Magnetic cusp experiment",
        "url": "https://arxiv.org/abs/1406.0133"
      }
    ],
    "conjecture": "McGuire proposes combining two suspended coils with a central ring, outer coils and end mirrors. Particles would circulate between the wells with limited leakage at the ends.",
    "evidence": "Measure losses at the two ends, the internal shields and their supports. Compare recoverable power against all heating, magnet, cooling and fuel-system inputs for the same operating interval."
  }
};
