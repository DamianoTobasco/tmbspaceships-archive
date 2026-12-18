/* Secondary IDs belong to the archive. Only the parent number refers to
 * the existing register. Coordinates are local to the corresponding shader. */
window.ComponentData = {
  "tmb-pump": {
    "short": {
      "1": "Ionizer",
      "2": "Left electrode",
      "3": "Hastelloy screens",
      "4": "Output circuit",
      "5": "Piston",
      "6": "Linear servo",
      "7": "Water jacket",
      "8": "Magnetron",
      "9": "Seed gas reservoir",
      "10": "Balancing airflow"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Left ionizer lead",
        "short": "Left ionizer lead",
        "at": [
          -2.12,
          0.786,
          -0.045
        ],
        "basis": "drawing",
        "text": "The left orange line descends from the ionizer to the larger electrode at the domed end of the chamber.",
        "source": "Upper left · outer orange line"
      },
      {
        "n": "1b",
        "parent": "1",
        "name": "Right ionizer lead",
        "short": "Right ionizer lead",
        "at": [
          -0.41,
          0.786,
          -0.045
        ],
        "basis": "drawing",
        "text": "This orange line connects the other side of the ionizer to the smaller electrode beside the piston. The neighboring red line belongs to the output circuit.",
        "source": "Above piston · orange line"
      },
      {
        "n": "1c",
        "parent": "1",
        "name": "Insulating feedthroughs",
        "short": "Feedthroughs",
        "at": [
          -0.75,
          0.544,
          -0.045
        ],
        "basis": "model",
        "text": "The model adds ribbed insulating sleeves where the four leads cross the chamber wall. The drawing leaves the insulation and seals unspecified.",
        "source": "ribbed sleeves above chamber"
      },
      {
        "n": "2a",
        "parent": "2",
        "name": "Piston-side electrode",
        "short": "Right electrode",
        "at": [
          -0.41,
          0.184,
          -0.045
        ],
        "basis": "drawing",
        "text": "The smaller orange circle sits between the screens and the curved piston face. Its ring shape and orientation in depth are inferred.",
        "source": "Center · smaller orange circle",
        "cut": true
      },
      {
        "n": "2b",
        "parent": "2",
        "name": "Illustrated discharge path",
        "short": "Discharge path",
        "at": [
          -1.165,
          0,
          -0.045
        ],
        "basis": "effect",
        "text": "The blue light traces a possible discharge between the electrodes. The sketch gives no arc trajectory or brightness data.",
        "source": "Animation · blue light through screens",
        "cut": true
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Screens on the blue lead",
        "short": "Blue screen bank",
        "at": [
          -1.544,
          0.264,
          0
        ],
        "basis": "drawing",
        "text": "Nine alternating screens connect to the lower blue conductor. The model adds contact collars and openings around the opposite conductor.",
        "source": "Chamber · blue screen connections",
        "cut": true
      },
      {
        "n": "3b",
        "parent": "3",
        "name": "Screens on the red lead",
        "short": "Red screen bank",
        "at": [
          -0.986,
          0.264,
          0
        ],
        "basis": "drawing",
        "text": "The other nine screens connect to the upper red conductor. The outline of each disc follows the changing screen heights in the side view.",
        "source": "Chamber · red screen connections",
        "cut": true
      },
      {
        "n": "4a",
        "parent": "4",
        "name": "Blue output lead",
        "short": "Blue output lead",
        "at": [
          -1.833,
          0.655,
          -0.045
        ],
        "basis": "drawing",
        "text": "The blue connection rises from the lower screen conductor to the output box. The circuit sketch shows a coil on this side.",
        "source": "Output block · left blue line"
      },
      {
        "n": "4b",
        "parent": "4",
        "name": "Red output lead",
        "short": "Red output lead",
        "at": [
          -0.697,
          0.655,
          -0.045
        ],
        "basis": "drawing",
        "text": "The red connection rises from the upper screen conductor to the other output terminal. The sketch places a capacitor across both terminals.",
        "source": "Output block · right red line"
      },
      {
        "n": "5a",
        "parent": "5",
        "name": "Recessed piston face",
        "short": "Piston face",
        "at": [
          -0.075,
          0.128,
          0
        ],
        "basis": "drawing",
        "text": "The curved face forms the moving end of the chamber. The drawing shows its profile beside the smaller electrode but gives no clearance.",
        "source": "Center · concave green profile",
        "cut": "full",
        "motion": "piston"
      },
      {
        "n": "5b",
        "parent": "5",
        "name": "Piston edge grooves",
        "short": "Piston grooves",
        "at": [
          0.131,
          0.316,
          0
        ],
        "basis": "drawing",
        "text": "Three notches along each edge of the piston appear here as circumferential grooves. The sketch leaves the seal design open.",
        "source": "Center · notches on green piston",
        "cut": true,
        "motion": "piston"
      },
      {
        "n": "6a",
        "parent": "6",
        "name": "Servo winding cross sections",
        "short": "Servo windings",
        "at": [
          2.055,
          0.238,
          0.006
        ],
        "basis": "model",
        "text": "The copper-colored circles represent winding turns around the drive axis. The drawing shows rows of dots without a winding layout.",
        "source": "rows around drive shaft",
        "cut": true
      },
      {
        "n": "6b",
        "parent": "6",
        "name": "Drive end cap and guide bushing",
        "short": "End cap and guide",
        "at": [
          2.562,
          0.143,
          0
        ],
        "basis": "model",
        "text": "The model adds a stepped cap with a central guide at the end of the drive. The sketch shows an end outline and airflow arrows without bearing details.",
        "source": "far right end of drive"
      },
      {
        "n": "7a",
        "parent": "7",
        "name": "Inner cylinder wall",
        "short": "Cylinder wall",
        "at": [
          0.988,
          0.36,
          0
        ],
        "basis": "drawing",
        "text": "The inner wall defines the piston bore. The narrow space between this wall and the outer shell represents the water jacket.",
        "source": "Long section · inner blue wall",
        "cut": true
      },
      {
        "n": "7b",
        "parent": "7",
        "name": "Bolted jacket flanges",
        "short": "Jacket flanges",
        "at": [
          0.642,
          0.54,
          0
        ],
        "basis": "model",
        "text": "Raised bands with fasteners mark possible joints along the outer shell. The drawing gives no joint layout or fastening details.",
        "source": "bands around outer shell"
      },
      {
        "n": "8a",
        "parent": "8",
        "name": "Magnetron coupling port",
        "short": "Magnetron port",
        "at": [
          -0.729,
          -0.56,
          0.015
        ],
        "basis": "model",
        "text": "The short neck represents a possible microwave path from the magnetron to the chamber. The sketch leaves its internal construction open.",
        "source": "above magnetron"
      },
      {
        "n": "8b",
        "parent": "8",
        "name": "Magnetron housing fins",
        "short": "Housing fins",
        "at": [
          -0.606,
          -0.89,
          0.179
        ],
        "basis": "model",
        "text": "The fins add exposed surface area to the magnetron housing. The original symbol gives no cooling details.",
        "source": "finned housing under chamber"
      },
      {
        "n": "9a",
        "parent": "9",
        "name": "Chamber inlet",
        "short": "Chamber inlet",
        "at": [
          -1.801,
          -0.468,
          -0.045
        ],
        "basis": "drawing",
        "text": "The vertical passage links the heater to the chamber beneath the first screens. Amber tracers show the proposed upward feed.",
        "source": "Lower left · opening through jacket",
        "cut": true
      },
      {
        "n": "9b",
        "parent": "9",
        "name": "Filament heater",
        "short": "Filament heater",
        "at": [
          -1.88,
          -0.771,
          -0.045
        ],
        "basis": "drawing",
        "text": "The sketch places a filament above the wire feed to heat material entering the chamber. The glowing turns illustrate its position and shape.",
        "source": "Lower left · heater coil",
        "cut": true
      },
      {
        "n": "9c",
        "parent": "9",
        "name": "Metal wire feed",
        "short": "Wire feed",
        "at": [
          -1.866,
          -0.9,
          -0.061
        ],
        "basis": "drawing",
        "text": "The wire enters from the left below the filament. The sketch identifies it as a source of metal ions without showing how they form.",
        "source": "Lower left · wire entering heater",
        "cut": true
      },
      {
        "n": "9d",
        "parent": "9",
        "name": "Solenoid vent",
        "short": "Solenoid vent",
        "at": [
          -1.801,
          -1.073,
          -0.045
        ],
        "basis": "drawing",
        "text": "The short projection beneath the heater marks the vent. The drawing gives no valve internals or vent destination.",
        "source": "Lower left · outlet under heater"
      },
      {
        "n": "9e",
        "parent": "9",
        "name": "Reservoir feed line",
        "short": "Reservoir line",
        "at": [
          -1.606,
          -0.844,
          -0.045
        ],
        "basis": "drawing",
        "text": "This short connection carries the proposed seed gas from the horizontal reservoir into the side of the heater housing.",
        "source": "Lower left · reservoir connection"
      },
      {
        "n": "9f",
        "parent": "9",
        "name": "Illustrated seed gas and metal feed",
        "short": "Feed tracers",
        "at": [
          -1.872,
          -0.177,
          -0.045
        ],
        "basis": "effect",
        "text": "Cyan markers follow the gas into the heater. Amber marks the rising feed and blue shows where it meets the illustrated discharge, with hours between top-ups compressed into seconds.",
        "source": "Animation · inlet and chamber entrance",
        "cut": true
      },
      {
        "n": "10a",
        "parent": "10",
        "name": "Hollow piston rod",
        "short": "Hollow piston rod",
        "at": [
          1.391,
          0.078,
          0
        ],
        "basis": "model",
        "text": "The rod moves with the piston along the servo axis. The model uses a hollow center to interpret the airflow arrows in the sketch.",
        "source": "center of drive",
        "cut": true,
        "motion": "piston"
      },
      {
        "n": "10b",
        "parent": "10",
        "name": "Side openings in the piston rod",
        "short": "Rod openings",
        "at": [
          0.964,
          0.078,
          0
        ],
        "basis": "model",
        "text": "The model interprets the branching airflow arrows behind the piston as openings in the rod. Their number and shape are inferred.",
        "source": "holes behind piston",
        "cut": true,
        "motion": "piston"
      }
    ],
    "groups": [
      {
        "name": "Inlet",
        "section": "inlet",
        "primary": "9",
        "ids": [
          "9a",
          "9b",
          "9c",
          "9d",
          "9",
          "8"
        ]
      },
      {
        "name": "Feed path",
        "section": "inlet",
        "ids": [
          "9e",
          "9f",
          "8a",
          "8b",
          "2",
          "2a"
        ]
      },
      {
        "name": "Ionizer",
        "ids": [
          "1",
          "1a",
          "1b",
          "1c",
          "2",
          "2a"
        ]
      },
      {
        "name": "Output",
        "ids": [
          "4a",
          "4b",
          "3a",
          "3b",
          "2b",
          "4"
        ]
      },
      {
        "name": "Piston",
        "ids": [
          "5a",
          "5b",
          "7a",
          "7b",
          "10a",
          "10b"
        ]
      },
      {
        "name": "Drive",
        "ids": [
          "6a",
          "6b",
          "6",
          "5",
          "10",
          "7"
        ]
      }
    ]
  },
  "tmb-bubble": {
    "short": {
      "1": "Rigid hull",
      "2": "Heated antenna",
      "3": "Attitude control",
      "4": "Main controller",
      "5": "Propulsion",
      "6": "AC bus",
      "7": "Buoyancy system",
      "8": "DC bus",
      "9": "Battery",
      "10": "Bubble boundary",
      "11": "Air displacement"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Hull joint band",
        "short": "Hull joint",
        "at": [
          0.955,
          0.404,
          0
        ],
        "basis": "model",
        "text": "This band marks the joint between the cylindrical shell and the rounded end. The drawing gives only the hull outline.",
        "source": "upper right shoulder"
      },
      {
        "n": "1b",
        "parent": "1",
        "name": "Avionics mounting rail",
        "short": "Mounting rail",
        "at": [
          0.795,
          0.135,
          -0.109
        ],
        "cut": true,
        "basis": "model",
        "text": "The dark rail carries the equipment cases in this model. The block diagram leaves the mounting arrangement open.",
        "source": "behind the top row"
      },
      {
        "n": "2a",
        "parent": "2",
        "name": "Left antenna housing",
        "short": "Antenna housing",
        "at": [
          -1.066,
          0,
          0.12
        ],
        "cut": true,
        "basis": "model",
        "text": "The ribbed case represents the antenna block inside the hull. The drawing gives no heater construction.",
        "source": "left end"
      },
      {
        "n": "2b",
        "parent": "2",
        "name": "Antenna feedthrough",
        "short": "Feedthrough",
        "at": [
          -1.344,
          0.003,
          0.073
        ],
        "basis": "model",
        "text": "A stepped collar surrounds the antenna where it passes through the shell. Its shape and insulation are inferred.",
        "source": "left hull opening"
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Attitude controller connection",
        "short": "Attitude link",
        "at": [
          -0.356,
          0.195,
          0.002
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The line connects the attitude block to the main controller. The drawing leaves signal direction and wiring details open.",
        "source": "Upper left · line to Main MCU"
      },
      {
        "n": "4a",
        "parent": "4",
        "name": "Controller to buoyancy connection",
        "short": "Controller link",
        "at": [
          -0.105,
          0.012,
          0.004
        ],
        "cut": true,
        "basis": "drawing",
        "text": "This short connection joins the top controller to the buoyancy block below it. The diagram does not identify the signals.",
        "source": "Center · vertical link below Main MCU"
      },
      {
        "n": "5a",
        "parent": "5",
        "name": "Propulsion to antenna connection",
        "short": "Steering link",
        "at": [
          0.903,
          0.195,
          0.002
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The upper line leads from the propulsion block to the right antenna. It is separate from the lower buoyancy connection.",
        "source": "Upper right · line to the right antenna"
      },
      {
        "n": "6a",
        "parent": "6",
        "name": "Connection between power buses",
        "short": "AC–DC bus link",
        "at": [
          -0.374,
          -0.318,
          0.016
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "The lower line joins the two power buses. The diagram gives no details of power conversion between them.",
        "source": "Bottom edge · line joining the two buses"
      },
      {
        "n": "7a",
        "parent": "7",
        "name": "Left buoyancy output",
        "short": "Left output",
        "at": [
          -0.577,
          -0.003,
          0.005
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "Follow the red lead from the buoyancy block to the left antenna. Its routing through the hull is illustrative.",
        "source": "Left of center · arrow to left antenna"
      },
      {
        "n": "7b",
        "parent": "7",
        "name": "Right buoyancy output",
        "short": "Right output",
        "at": [
          0.585,
          -0.003,
          0.005
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "This second output reaches the right antenna below the propulsion connection. The model distinguishes the two paths by color.",
        "source": "Right of center · arrow to right antenna"
      },
      {
        "n": "8a",
        "parent": "8",
        "name": "Battery connection to the DC bus",
        "short": "Battery lead",
        "at": [
          0.661,
          -0.195,
          0.002
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "The short link connects the battery to the DC bus. The source gives no terminal or cable details.",
        "source": "Lower right · line beside Battery"
      },
      {
        "n": "9a",
        "parent": "9",
        "name": "Battery retaining straps",
        "short": "Battery straps",
        "at": [
          1.021,
          -0.177,
          0.145
        ],
        "cut": "full",
        "basis": "model",
        "text": "Two narrow bands wrap the battery case to illustrate how the pack might be held in place.",
        "source": "battery face"
      }
    ],
    "groups": [
      {
        "name": "Housing",
        "ids": [
          "1a",
          "1b",
          "2a",
          "2b",
          "9a"
        ]
      },
      {
        "name": "Signal paths",
        "ids": [
          "3a",
          "4a",
          "5a",
          "7a",
          "7b"
        ]
      },
      {
        "name": "Power",
        "ids": [
          "6a",
          "8a",
          "6",
          "8",
          "9"
        ]
      }
    ]
  },
  "tmb-craft": {
    "short": {
      "1": "Heated antenna",
      "2": "Ion diaphragm",
      "3": "Drive coils",
      "4": "Antenna supply",
      "5": "Master controller",
      "6": "Gas controller",
      "7": "Electron reservoir",
      "8": "Input resolver",
      "9": "Gas supplies",
      "10": "Ion wave zone",
      "11": "Soliton envelope",
      "12": "Electron bunches"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Antenna base collar",
        "short": "Base collar",
        "at": [
          -1.164,
          0,
          0.093
        ],
        "cut": true,
        "basis": "model",
        "text": "The ridged sleeve marks the transition from the left electronics case to the antenna stem. The poster gives no connector detail.",
        "source": "left antenna base"
      },
      {
        "n": "2a",
        "parent": "2",
        "name": "Annular permanent magnet",
        "short": "Ring magnet",
        "at": [
          -1.502,
          0.155,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The poster places a ring magnet around the diaphragm opening. The dark section moves with the center of the diaphragm.",
        "source": "Lower right · diaphragm note",
        "motion": "magnet"
      },
      {
        "n": "2b",
        "parent": "2",
        "name": "Diaphragm rim support",
        "short": "Rim support",
        "at": [
          1.51,
          0.411,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The model holds the outer rim in a stationary ring while the corrugated center flexes. The poster does not specify this attachment.",
        "source": "outer diaphragm edge"
      },
      {
        "n": "2c",
        "parent": "2",
        "name": "End opening around the antenna",
        "short": "End opening",
        "at": [
          1.734,
          0.165,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The poster leaves a gap around the antenna at the end of the hull. The shape of the surrounding lip is inferred.",
        "source": "Right end · opening beside the antenna"
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Stationary winding support",
        "short": "Coil support",
        "at": [
          -1.38,
          0.294,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The support ring holds the winding pack apart from the moving diaphragm. Its profile is a model detail.",
        "source": "behind the left coils"
      },
      {
        "n": "9a",
        "parent": "9",
        "name": "Propane seed gas line",
        "short": "Propane line",
        "at": [
          -0.717,
          0.392,
          0.021
        ],
        "cut": true,
        "basis": "drawing",
        "text": "Gold highlights follow the poster’s leftward arrows along the upper supply line. The tank and tube shapes are illustrative.",
        "source": "Top of hull · leftward arrows"
      },
      {
        "n": "9b",
        "parent": "9",
        "name": "Helium supply",
        "short": "Helium supply",
        "at": [
          0.853,
          -0.392,
          0.072
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "The poster assigns helium to diaphragm lubrication. The blue cylinder represents that supply and the lower line carries it toward the ends.",
        "source": "Lower right · helium label"
      },
      {
        "n": "9c",
        "parent": "9",
        "name": "Upper inline valve",
        "short": "Upper line valve",
        "at": [
          0,
          0.392,
          0.047
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The crossed circle marks a valve along the propane line. The poster gives no internal valve design.",
        "source": "Upper line · central crossed circle"
      },
      {
        "n": "9d",
        "parent": "9",
        "name": "Upper branch valve",
        "short": "Upper end valve",
        "at": [
          1.205,
          0.23,
          0.046
        ],
        "cut": true,
        "basis": "drawing",
        "text": "This valve sits on the short branch from the propane supply toward the right end assembly.",
        "source": "Right end · upper crossed circle"
      },
      {
        "n": "9e",
        "parent": "9",
        "name": "Lower inline valve",
        "short": "Lower line valve",
        "at": [
          0.265,
          -0.392,
          0.047
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "This valve lies between the helium supply and the long run toward the left end. Its timing is unspecified.",
        "source": "Lower line · crossed circle below the resolver"
      },
      {
        "n": "9f",
        "parent": "9",
        "name": "Lower branch valve",
        "short": "Lower end valve",
        "at": [
          1.205,
          -0.23,
          0.046
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "The second helium valve is on the branch leading toward the right end assembly. The poster does not specify its actuator.",
        "source": "Right end · lower crossed circle"
      },
      {
        "n": "10a",
        "parent": "10",
        "name": "Fuselage skin",
        "short": "Fuselage skin",
        "at": [
          0.25,
          0.506,
          0
        ],
        "basis": "drawing",
        "text": "The skin separates the equipment bay from the proposed ion layer. The section thickness and joining bands are model interpretations.",
        "source": "Upper hull · beneath the red arrows"
      }
    ],
    "groups": [
      {
        "name": "End fittings",
        "ids": [
          "1a",
          "2a",
          "2b",
          "2c",
          "3a",
          "10a"
        ]
      },
      {
        "name": "Gas lines",
        "ids": [
          "9a",
          "9b",
          "9c",
          "9d",
          "9e",
          "9f"
        ]
      }
    ]
  },
  "tmb-mod": {
    "short": {
      "1": "Diaphragm",
      "2": "Heated antenna",
      "3": "Permanent magnet",
      "4": "Support pillar",
      "5": "High-voltage feed",
      "6": "Feed insulator",
      "7": "Gas inlet zone",
      "8": "Electron-rich gas",
      "9": "Mixed zone",
      "10": "Ion-rich gas"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Central diaphragm opening",
        "short": "Gas passage",
        "at": [
          0.058,
          0.142,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The rolled edge surrounds the gap where the sketch shows gas entering the plume. Teal highlights trace one possible path.",
        "source": "Center · gap around the antenna feed",
        "motion": "diaphragm"
      },
      {
        "n": "1b",
        "parent": "1",
        "name": "Diaphragm rim clamp",
        "short": "Rim clamp",
        "at": [
          0.049,
          1.035,
          0
        ],
        "basis": "model",
        "text": "The outer clamp holds the rim still as the center flexes. The source does not specify how the rim is retained.",
        "source": "top of the disc"
      },
      {
        "n": "1c",
        "parent": "1",
        "name": "Flange fasteners",
        "short": "Rim fasteners",
        "at": [
          -0.113,
          -1.004,
          0
        ],
        "basis": "model",
        "text": "The small socket heads around the flange represent the fasteners joining the two clamp halves. Their number and spacing are illustrative.",
        "source": "outer flange"
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Diaphragm drive winding pack",
        "short": "Drive windings",
        "at": [
          0.399,
          -0.58,
          0.267
        ],
        "basis": "model",
        "text": "The copper bands interpret the closely spaced marks behind the magnet as a drive winding. The drawing gives no winding layout.",
        "source": "Model interpretation · lower winding marks"
      },
      {
        "n": "3b",
        "parent": "3",
        "name": "Circular profiles in the drive block",
        "short": "Drive block faces",
        "at": [
          0.769,
          0.675,
          0.287
        ],
        "basis": "drawing",
        "text": "Four circular profiles appear on each blue block in the sketch. The model gives them depth, but their internal function is unspecified.",
        "source": "Upper blue block · four circles"
      },
      {
        "n": "4a",
        "parent": "4",
        "name": "Lower support pillar",
        "short": "Lower pillar",
        "at": [
          1.41,
          -0.58,
          0.24
        ],
        "basis": "drawing",
        "text": "The lower pillar carries the second drive assembly opposite the upper one. The sketch labels both supports as water cooled.",
        "source": "Lower right · support pillar label"
      },
      {
        "n": "4b",
        "parent": "4",
        "name": "Rim support bracket",
        "short": "Rim bracket",
        "at": [
          0.147,
          0.844,
          0.15
        ],
        "basis": "model",
        "text": "This bracket links the stationary rim to the upper support assembly. The source leaves that connection open.",
        "source": "upper rim connection"
      },
      {
        "n": "4c",
        "parent": "4",
        "name": "Rear support frame",
        "short": "Rear frame",
        "at": [
          2.011,
          0.26,
          0.303
        ],
        "basis": "model",
        "text": "A common backplate holds the two pillars and the central feed in alignment. The sketch ends before their rear attachments.",
        "source": "right end"
      },
      {
        "n": "4d",
        "parent": "4",
        "name": "Pillar retaining band",
        "short": "Pillar band",
        "at": [
          1.864,
          -0.718,
          0.271
        ],
        "basis": "model",
        "text": "A band wraps the lower pillar beside the rear frame. Its visible fastener is part of the model’s proposed mounting arrangement.",
        "source": "lower pillar"
      },
      {
        "n": "5a",
        "parent": "5",
        "name": "Cooling branch to upper support",
        "short": "Cooling branch",
        "at": [
          1.62,
          0.249,
          0.038
        ],
        "basis": "model",
        "text": "The short vertical branch illustrates a possible cooling connection. The source labels water cooling without showing this route.",
        "source": "above the central feed"
      },
      {
        "n": "5b",
        "parent": "5",
        "name": "Feed sleeve coupling",
        "short": "Sleeve coupling",
        "at": [
          0.487,
          0,
          0.146
        ],
        "basis": "model",
        "text": "The gold collar marks where the central sleeve meets the exposed insulator. The source gives no joint detail.",
        "source": "end of the white insulator"
      },
      {
        "n": "10a",
        "parent": "10",
        "name": "Illustrated compression front",
        "short": "Compression front",
        "at": [
          -1.684,
          0.21,
          0
        ],
        "basis": "effect",
        "text": "Moving bands illustrate how a disturbance from the diaphragm might travel through the gas. Their spacing gives no measured wave speed.",
        "source": "Animation · bands crossing the plume"
      }
    ],
    "groups": [
      {
        "name": "Drive",
        "ids": [
          "1a",
          "1b",
          "1c",
          "3a",
          "3b",
          "10a"
        ]
      },
      {
        "name": "Supports",
        "ids": [
          "4a",
          "4b",
          "4c",
          "4d",
          "5a",
          "5b"
        ]
      }
    ]
  },
  "tmb-reactor": {
    "short": {
      "1": "Mirror coils",
      "2": "Chamber",
      "3": "FRC plasmoid",
      "4": "Beam injectors",
      "5": "Open flux paths",
      "6": "Magnetic nozzle",
      "7": "Exhaust plume"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Chamber winding pack",
        "short": "Coil turns",
        "at": [
          -0.394,
          0.688,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The copper-colored circles show individual turns around the chamber. The archive illustration leaves the winding cross section open.",
        "source": "central coil section"
      },
      {
        "n": "1b",
        "parent": "1",
        "name": "Coil retaining flange",
        "short": "Coil flange",
        "at": [
          -0.764,
          0.662,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The side flanges keep the turns together along the chamber axis. Their shapes and attachments are illustrative.",
        "source": "edge of a winding pack"
      },
      {
        "n": "1c",
        "parent": "1",
        "name": "Winding support sleeve",
        "short": "Coil sleeve",
        "at": [
          -1.27,
          0.531,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The dark layer separates the winding pack from the chamber wall. Its material and thickness are unspecified.",
        "source": "below the windings"
      },
      {
        "n": "1d",
        "parent": "1",
        "name": "Nozzle throat mirror coil",
        "short": "Throat coil",
        "at": [
          0.896,
          0.404,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The second mirror winding sits at the narrow end of the chamber. Cyan paths converge here before spreading into the nozzle.",
        "source": "Archive illustration · narrow throat"
      },
      {
        "n": "2a",
        "parent": "2",
        "name": "Rounded chamber end",
        "short": "End cap",
        "at": [
          -2.101,
          0,
          0
        ],
        "basis": "model",
        "text": "The model closes the chamber behind the first mirror with a rounded shell. The archive illustration gives no closure or seal design.",
        "source": "left end of chamber"
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Plasma boundary or separatrix",
        "short": "Separatrix",
        "at": [
          -0.46,
          0.349,
          0
        ],
        "cut": true,
        "basis": "effect",
        "text": "The bright rim marks the proposed boundary between closed field lines in the plasma and open paths around it.",
        "source": "Archive illustration · edge of the central plasma"
      },
      {
        "n": "4a",
        "parent": "4",
        "name": "Injector port collar",
        "short": "Injector port",
        "at": [
          -1.452,
          0.457,
          0.097
        ],
        "basis": "model",
        "text": "The small ring marks where the angled injector meets the chamber. The illustration gives no connection or sealing detail.",
        "source": "upper chamber entry"
      },
      {
        "n": "4b",
        "parent": "4",
        "name": "Injector housing fins",
        "short": "Injector fins",
        "at": [
          -1.789,
          -0.783,
          0.109
        ],
        "basis": "model",
        "text": "The raised rings on the stem are an interpretation of a finned housing. The illustration gives no thermal design.",
        "source": "lower injector stem"
      },
      {
        "n": "4c",
        "parent": "4",
        "name": "Incoming neutral beam",
        "short": "Neutral beam",
        "at": [
          -1.279,
          0.289,
          0
        ],
        "cut": true,
        "basis": "effect",
        "text": "Green pulses travel inward from the two injector ports. They illustrate the proposed path of neutral atoms toward the plasma.",
        "source": "Archive illustration · green injector paths"
      },
      {
        "n": "6a",
        "parent": "6",
        "name": "Nozzle field shaping coils",
        "short": "Nozzle coils",
        "at": [
          1.341,
          0.499,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "Two further windings surround the widening nozzle. They represent the proposed shaping of the outgoing magnetic field.",
        "source": "Archive illustration · coils around the flare"
      },
      {
        "n": "6b",
        "parent": "6",
        "name": "Nozzle exit rim",
        "short": "Exit rim",
        "at": [
          2.034,
          0.811,
          0
        ],
        "basis": "model",
        "text": "The rounded lip marks the end of the solid nozzle wall. The illustrated exhaust continues beyond it.",
        "source": "rightmost edge of bell"
      },
      {
        "n": "7a",
        "parent": "7",
        "name": "Outgoing particle traces",
        "short": "Particle paths",
        "at": [
          2.27,
          0.368,
          0
        ],
        "basis": "effect",
        "text": "Magenta highlights represent the proposed path of alpha particles leaving the nozzle. Their motion gives no measurement of thrust.",
        "source": "Archive illustration · magenta trails"
      }
    ],
    "groups": [
      {
        "name": "Coils",
        "ids": [
          "1a",
          "1b",
          "1c",
          "1d",
          "2a",
          "6a"
        ]
      },
      {
        "name": "Flow",
        "ids": [
          "3a",
          "4a",
          "4b",
          "4c",
          "6b",
          "7a"
        ]
      }
    ]
  },
  "craft": {
    "short": {
      "25": "Rotating tip",
      "55": "Crew compartment",
      "56": "Power plant",
      "57": "Cargo bay",
      "58": "Faraday cage",
      "60": "Polarized vacuum",
      "100": "Outer wall",
      "150": "Xenon cavity",
      "200": "Inner wall",
      "300": "Microwave sources"
    },
    "extras": [
      {
        "n": "100a",
        "parent": "100",
        "name": "Upper leading section 121",
        "short": "Upper front",
        "at": [
          1.224,
          0.3189,
          0
        ],
        "basis": "drawing",
        "text": "This front slope joins the upper rear section in the patent’s proposed upward steering mode.",
        "source": "Fig. 2 · ref. 121"
      },
      {
        "n": "100b",
        "parent": "100",
        "name": "Upper trailing section 222",
        "short": "Upper rear",
        "at": [
          -0.52,
          0.6338,
          0
        ],
        "basis": "drawing",
        "text": "The top of the rear half mirrors the front. In the steering illustration both upper slopes brighten together.",
        "source": "Fig. 2 · ref. 222"
      },
      {
        "n": "100c",
        "parent": "100",
        "name": "Lower leading section 123",
        "short": "Lower front",
        "at": [
          0.99,
          -0.4235,
          0
        ],
        "basis": "drawing",
        "text": "This lower slope completes the forward half of the shroud. The drawing distinguishes it from the region above the rotation axis.",
        "source": "Fig. 2 · ref. 123"
      },
      {
        "n": "100d",
        "parent": "100",
        "name": "Lower trailing section 223",
        "short": "Lower rear",
        "at": [
          -1.32,
          -0.2759,
          0
        ],
        "basis": "drawing",
        "text": "The lower rear slope completes the back half of the cavity shroud beneath the rotation axis.",
        "source": "Fig. 2 · ref. 223"
      },
      {
        "n": "150a",
        "parent": "150",
        "name": "Resonant cavity shroud 156",
        "short": "Cavity shroud",
        "at": [
          0.117,
          0.7506,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "Together, both walls and the gas space between them form the shroud. The section shows how all three follow the hull.",
        "source": "Fig. 2 · ref. 156"
      },
      {
        "n": "300a",
        "parent": "300",
        "name": "Trailing microwave emitters",
        "short": "Rear emitters",
        "at": [
          -1.686,
          0.0475,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "A second set of emitters occupies the opposite taper. The patent shows both ends and leaves the spacing around each end open.",
        "source": "Fig. 2 · rear 300"
      },
      {
        "n": "58a",
        "parent": "58",
        "name": "Power plant shield",
        "short": "Power shield",
        "at": [
          -0.72,
          0.076,
          0.1942
        ],
        "cut": true,
        "basis": "drawing",
        "text": "This smaller enclosure separates the power plant from the crew and cargo shield. The mesh is an interpretation of the outline.",
        "source": "Fig. 2 · 58 around 56"
      },
      {
        "n": "58b",
        "parent": "58",
        "name": "Shield mounting rails",
        "short": "Shield mounts",
        "at": [
          0.288,
          -0.014,
          -0.37
        ],
        "cut": true,
        "basis": "model",
        "text": "Narrow rails behind the enclosures show one possible connection to the inner wall. Turn the cutaway to see their depth.",
        "source": "3D reconstruction"
      },
      {
        "n": "200a",
        "parent": "200",
        "name": "Inner panel edge",
        "short": "Liner joint",
        "at": [
          0.76,
          0.3759,
          -0.11
        ],
        "cut": true,
        "basis": "model",
        "text": "These narrow ribs mark the edges of the inner panels. The drawing leaves the panel joints unspecified.",
        "source": "3D reconstruction"
      },
      {
        "n": "300b",
        "parent": "300",
        "name": "Illustrated microwave excitation",
        "short": "Amber pulses",
        "at": [
          -1.354,
          0.1972,
          0
        ],
        "cut": true,
        "basis": "effect",
        "text": "Amber highlights travel inward from both tips along the gas space. Their color and speed make the proposed excitation visible.",
        "source": "Fig. 2 · wave marks 50"
      }
    ],
    "groups": [
      {
        "name": "Hull",
        "ids": [
          "100a",
          "100b",
          "100c",
          "100d",
          "150a",
          "200a"
        ]
      },
      {
        "name": "Inside",
        "ids": [
          "300a",
          "58a",
          "58b",
          "300b"
        ]
      }
    ]
  },
  "heem": {
    "short": {
      "100": "Rotating shell",
      "101": "Central support",
      "102": "Bearings",
      "103": "Four-arm frame",
      "200": "Charge generators",
      "300": "Pebble bed",
      "400": "Power converter",
      "500": "Electric motor"
    },
    "extras": [
      {
        "n": "100a",
        "parent": "100",
        "name": "Piezoelectric shell modules",
        "short": "Ceramic modules",
        "at": [
          -0.8992,
          0.433,
          -0.064
        ],
        "basis": "drawing",
        "text": "The tile pattern represents embedded piezoelectric material that would make the shell vibrate. The module shape and pattern are illustrative.",
        "source": "¶0022 · shell 100"
      },
      {
        "n": "100b",
        "parent": "100",
        "name": "Equatorial band",
        "short": "Shell seam",
        "at": [
          -0.998,
          0,
          -0.064
        ],
        "basis": "model",
        "text": "A polished band marks the equator of the spinning shell. The patent leaves its surface joints open.",
        "source": "3D reconstruction"
      },
      {
        "n": "200a",
        "parent": "200",
        "name": "Metal pellets and insulating links",
        "short": "Pellet chain",
        "at": [
          -0.072,
          -0.538,
          0.013
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The lower loop alternates conducting pellets with insulating links. Blue highlights trace their travel as the generator charges.",
        "source": "¶0037 · generators 200"
      },
      {
        "n": "200b",
        "parent": "200",
        "name": "Chain return pulleys",
        "short": "Return pulleys",
        "at": [
          0,
          0.76,
          0.044
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The wheels at each end guide the moving loop. The model adds spokes so the rotation is easier to follow.",
        "source": "Fig. 1 · inside 200"
      },
      {
        "n": "300a",
        "parent": "300",
        "name": "Pebble bed elements",
        "short": "Reactor pebbles",
        "at": [
          0.232,
          0.754,
          0
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The small circles in the upper ring represent the elements of the pebble bed. Their arrangement and warm glow are illustrative.",
        "source": "Fig. 1 · 300 and ¶0038"
      },
      {
        "n": "400a",
        "parent": "400",
        "name": "Ribbed converter housing",
        "short": "Converter fins",
        "at": [
          0.363,
          0.552,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "These thin fins identify the outside of the converter housing. The drawing gives only the outline of the converter.",
        "source": "3D reconstruction"
      },
      {
        "n": "500a",
        "parent": "500",
        "name": "Motor housing flange",
        "short": "Motor flange",
        "at": [
          0.296,
          0.391,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The raised rim marks the top of the motor housing immediately below the converter. The joint profile is inferred.",
        "source": "3D reconstruction"
      },
      {
        "n": "102a",
        "parent": "102",
        "name": "Bearing retaining ring",
        "short": "Retaining ring",
        "at": [
          0.257,
          -0.835,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The raised shoulder sits above the lower bearing. Its profile illustrates how the bearing could sit against the support.",
        "source": "3D reconstruction"
      },
      {
        "n": "100c",
        "parent": "100",
        "name": "Illustrated outward field",
        "short": "Field waves",
        "at": [
          1.175,
          0.255,
          -0.1
        ],
        "basis": "effect",
        "text": "Expanding bands represent the outward field proposed in the patent. They do not measure its strength or propagation speed.",
        "source": "Model visualization"
      }
    ],
    "groups": [
      {
        "name": "Shell",
        "ids": [
          "100a",
          "100b",
          "102a",
          "100c"
        ]
      },
      {
        "name": "Drive",
        "ids": [
          "200a",
          "200b",
          "300a",
          "400a",
          "500a"
        ]
      }
    ]
  },
  "rtsc": {
    "short": {
      "100": "Coated wire",
      "110": "Insulating core",
      "120": "Outer coating",
      "200": "Helical coil",
      "V": "Wire source V",
      "V*": "Coil source V*"
    },
    "extras": [
      {
        "n": "100a",
        "parent": "100",
        "name": "Tapered wire terminals",
        "short": "End terminals",
        "at": [
          1.843,
          0.13385,
          0.067
        ],
        "basis": "drawing",
        "text": "The tapered ends connect the wire to the lower circuit. The drawing leaves the terminal materials and joint design open.",
        "source": "Fig. 2 · ends of 100"
      },
      {
        "n": "100b",
        "parent": "100",
        "name": "Wire end collar",
        "short": "End collar",
        "at": [
          -1.69,
          0.257,
          0
        ],
        "basis": "model",
        "text": "A textured band marks the transition from the coating to the terminal. The application shows no collar detail.",
        "source": "3D reconstruction"
      },
      {
        "n": "100c",
        "parent": "100",
        "name": "Lead crimp",
        "short": "Wire crimp",
        "at": [
          1.986,
          0,
          0.071
        ],
        "basis": "model",
        "text": "This short sleeve joins the thin lower lead to the tapered end. Its shape is an interpretation of the drawn connection.",
        "source": "3D reconstruction"
      },
      {
        "n": "120a",
        "parent": "120",
        "name": "Coating and core interface",
        "short": "Layer boundary",
        "at": [
          0.5667,
          0.1414,
          0.1414
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The exposed boundary is where the application places the hypothetical supercurrent. The cyan highlight shows the location of that claim.",
        "source": "Fig. 2 · 110 and 120"
      },
      {
        "n": "Va",
        "parent": "V",
        "name": "Lower circuit leads",
        "short": "Wire leads",
        "at": [
          -1.143,
          -0.98,
          0.024
        ],
        "basis": "drawing",
        "text": "The lower pair of leads links V(t) to the two ends of the wire. Blue pulses distinguish this path from the coil circuit.",
        "source": "Fig. 2 · lower circuit"
      },
      {
        "n": "Vb",
        "parent": "V",
        "name": "Source connectors",
        "short": "Output jacks",
        "at": [
          0.315,
          -0.98,
          0.063
        ],
        "basis": "model",
        "text": "The collars beside the display mark where each cable meets the source. The drawing represents the source with a circuit symbol.",
        "source": "3D reconstruction"
      },
      {
        "n": "V*a",
        "parent": "V*",
        "name": "Upper circuit leads",
        "short": "Coil leads",
        "at": [
          0.862,
          1,
          0.024
        ],
        "basis": "drawing",
        "text": "The upper pair of leads connects V*(t) to the two ends of the helical winding. Amber highlights follow this independent path.",
        "source": "Fig. 2 · upper circuit"
      },
      {
        "n": "200a",
        "parent": "200",
        "name": "Coil lead junctions",
        "short": "Coil contacts",
        "at": [
          -1.25,
          0.466,
          0.042
        ],
        "basis": "model",
        "text": "The sleeves mark where the straight leads meet the winding. The filing leaves this contact geometry open.",
        "source": "3D reconstruction"
      },
      {
        "n": "V*b",
        "parent": "V*",
        "name": "Pulse trace displays",
        "short": "Pulse displays",
        "at": [
          0.133,
          1,
          0.155
        ],
        "basis": "model",
        "text": "The two displays distinguish the independent pulse sources. The waveforms and timing are illustrative.",
        "source": "3D reconstruction"
      },
      {
        "n": "100d",
        "parent": "100",
        "name": "Illustrated magnetic field",
        "short": "Field lines",
        "at": [
          -1.47,
          0.629,
          0.1286
        ],
        "basis": "effect",
        "text": "Green lines bend around a slice of the wire to illustrate the predicted magnetic response. The display represents a hypothesis.",
        "source": "Meissner effect discussion"
      }
    ],
    "groups": [
      {
        "name": "Wire",
        "ids": [
          "100a",
          "100b",
          "100c",
          "120a",
          "100d"
        ]
      },
      {
        "name": "Circuits",
        "ids": [
          "Va",
          "Vb",
          "V*a",
          "V*b",
          "200a"
        ]
      }
    ]
  },
  "fusion": {
    "short": {
      "75": "Plasma core",
      "100": "Cross-duct",
      "110": "Vacuum chamber",
      "115": "Inner surface",
      "116": "Outer surface",
      "200": "Rotating cones",
      "201": "Curved tip",
      "202": "Electric grids",
      "203": "Toroidal coil",
      "205": "Gas ports",
      "210": "Charged surface",
      "220": "Hollow shafts"
    },
    "extras": [
      {
        "n": "100a",
        "parent": "100",
        "name": "Shaft entry flange",
        "short": "Entry flange",
        "at": [
          -1.177,
          0.32,
          0
        ],
        "basis": "model",
        "text": "A broad flange surrounds the shaft where it enters each duct arm. The drawing leaves this interface open.",
        "source": "3D reconstruction"
      },
      {
        "n": "100b",
        "parent": "100",
        "name": "Flange fasteners",
        "short": "Flange bolts",
        "at": [
          1.229,
          -0.28,
          0
        ],
        "basis": "model",
        "text": "The small hexagonal heads surround the flange. Their number and spacing are visual details added to the model.",
        "source": "3D reconstruction"
      },
      {
        "n": "220a",
        "parent": "220",
        "name": "Shaft collars",
        "short": "Shaft collars",
        "at": [
          -1.647,
          -0.229,
          0
        ],
        "basis": "model",
        "text": "Raised bands distinguish the rotating shaft from the stationary flange. The filing leaves the collar arrangement unspecified.",
        "source": "3D reconstruction"
      },
      {
        "n": "220b",
        "parent": "220",
        "name": "Gas passage inside a shaft",
        "short": "Shaft bore",
        "at": [
          0,
          -1.498,
          -0.12
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "The open section reveals the hollow center of the shaft. In the proposed design the same shaft turns the cone and carries gas.",
        "source": "Fig. 1 · ref. 220"
      },
      {
        "n": "220c",
        "parent": "220",
        "name": "Illustrated gas flow",
        "short": "Gas tracers",
        "at": [
          0,
          1.526,
          -0.025
        ],
        "cut": "full",
        "basis": "effect",
        "text": "Blue highlights follow the proposed path through the shafts and out of the rotating ports. Their spacing and speed are illustrative.",
        "source": "Fig. 1 · 220 to 205"
      },
      {
        "n": "200a",
        "parent": "200",
        "name": "Hollow cone interior",
        "short": "Cone interior",
        "at": [
          -0.68,
          -0.066,
          -0.085
        ],
        "cut": "full",
        "basis": "drawing",
        "text": "The cutaway opens the cone between its shaft and tip to show the space occupied by the optional grid assembly.",
        "source": "Fig. 1 · inside 200"
      },
      {
        "n": "202a",
        "parent": "202",
        "name": "Grid perimeter",
        "short": "Grid rim",
        "at": [
          -0.75,
          0.21,
          0
        ],
        "cut": "full",
        "basis": "model",
        "text": "A narrow border surrounds each mesh disc. The model adds these rims to distinguish the grids from the cone wall.",
        "source": "3D reconstruction"
      },
      {
        "n": "203a",
        "parent": "203",
        "name": "Coil winding pattern",
        "short": "Coil turns",
        "at": [
          0.201,
          -0.84,
          0
        ],
        "cut": "full",
        "basis": "model",
        "text": "Copper-colored bands distinguish the winding from the neighboring grids. The turn pattern is illustrative.",
        "source": "3D reconstruction"
      },
      {
        "n": "115a",
        "parent": "115",
        "name": "Illustrated wall excitation",
        "short": "Wall glow",
        "at": [
          -0.393,
          0.85,
          -0.292
        ],
        "cut": true,
        "basis": "effect",
        "text": "Violet light marks the inner surface the application proposes to vibrate. Its brightness conveys no measured temperature or field strength.",
        "source": "Fig. 1 · near 115"
      }
    ],
    "groups": [
      {
        "name": "Drive",
        "ids": [
          "100a",
          "100b",
          "220a",
          "220b",
          "220c"
        ]
      },
      {
        "name": "Inside",
        "ids": [
          "200a",
          "202a",
          "203a",
          "115a"
        ]
      }
    ]
  },
  "hfgw": {
    "short": {
      "100": "Gas-filled shell",
      "105": "Outer surface",
      "106": "Inner surface",
      "200": "Sound generators",
      "300": "Acoustic cavities",
      "301": "Charged face",
      "400": "Microwave sources",
      "500": "Electrical source",
      "600": "Support frame",
      "700": "Wiring",
      "800": "Central motor"
    },
    "extras": [
      {
        "n": "100a",
        "parent": "100",
        "name": "Gas space around the wedges",
        "short": "Shell gas",
        "at": [
          -0.91,
          0.435,
          -0.64
        ],
        "cut": true,
        "basis": "drawing",
        "text": "Gas fills the space around both wedges. Each wedge also encloses its own acoustic cavity.",
        "source": "Fig. 1 · inside 100"
      },
      {
        "n": "800a",
        "parent": "800",
        "name": "Upper and lower drive shafts",
        "short": "Offset shafts",
        "at": [
          0.07,
          0.17,
          0.022
        ],
        "cut": true,
        "basis": "model",
        "text": "The model uses two short shafts to show the parallel, offset axes described in the patent. Their spacing and drive connections are inferred.",
        "source": "3D reconstruction"
      },
      {
        "n": "800b",
        "parent": "800",
        "name": "Drive mounting collars",
        "short": "Drive collars",
        "at": [
          -0.07,
          -0.218,
          0.055
        ],
        "cut": true,
        "basis": "model",
        "text": "These stepped collars mark the connection between each shaft and its rotating wedge. The drawing omits the joint detail.",
        "source": "3D reconstruction"
      },
      {
        "n": "600a",
        "parent": "600",
        "name": "Support rail clamps",
        "short": "Rail clamps",
        "at": [
          -1.409,
          0,
          0.054
        ],
        "cut": true,
        "basis": "model",
        "text": "The dark clamps join the parallel rails of the modeled crossbar. The drawing leaves the attachment hardware open.",
        "source": "3D reconstruction"
      },
      {
        "n": "700a",
        "parent": "700",
        "name": "Wiring to the end emitters",
        "short": "Emitter feed",
        "at": [
          0.93,
          0,
          0.012
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The horizontal conductor follows the support toward the emitters at both ends. The moving highlight illustrates the path.",
        "source": "Fig. 1 · 700 along 600"
      },
      {
        "n": "700b",
        "parent": "700",
        "name": "Connection to the shell",
        "short": "Shell lead",
        "at": [
          0.68,
          -0.516,
          -0.928
        ],
        "cut": true,
        "basis": "drawing",
        "text": "The lower cable runs from the electrical source to the shell. Its route in depth is inferred to keep it clear of the turning wedges.",
        "source": "Fig. 1 · 500 to 106"
      },
      {
        "n": "700c",
        "parent": "700",
        "name": "Shell contact fitting",
        "short": "Shell contact",
        "at": [
          0.68,
          -0.602,
          -0.9
        ],
        "cut": true,
        "basis": "model",
        "text": "The small collar marks the shell end of the lower cable. The patent gives no detail for this contact.",
        "source": "3D reconstruction"
      },
      {
        "n": "500a",
        "parent": "500",
        "name": "Power source terminals",
        "short": "Source terminals",
        "at": [
          0.68,
          -0.256,
          -0.913
        ],
        "cut": true,
        "basis": "model",
        "text": "Two short connectors attach the source to its cables. Their shape and the source housing are illustrative.",
        "source": "3D reconstruction"
      },
      {
        "n": "400a",
        "parent": "400",
        "name": "Emitter mounting plate",
        "short": "Emitter plate",
        "at": [
          -1.515,
          0.055,
          0
        ],
        "cut": true,
        "basis": "model",
        "text": "The circular faceplate meets the rail at the left end. The drawing shows an emitter symbol here and leaves its mounting open.",
        "source": "3D reconstruction"
      },
      {
        "n": "105a",
        "parent": "105",
        "name": "Illustrated wavefronts",
        "short": "Wavefronts",
        "at": [
          1.15,
          0.937,
          -0.12
        ],
        "basis": "effect",
        "text": "The expanding gold bands illustrate the proposed gravitational waves. Their motion and intensity are schematic.",
        "source": "Model visualization"
      }
    ],
    "groups": [
      {
        "name": "Structure",
        "ids": [
          "100a",
          "800a",
          "800b",
          "600a",
          "400a",
          "105a"
        ]
      },
      {
        "name": "Wiring",
        "ids": [
          "700a",
          "700b",
          "700c",
          "500a"
        ]
      }
    ]
  },
  "volfson": {
    "short": {
      "1": "Outer shield",
      "2": "Inner shield",
      "3": "Upper shell",
      "4": "Lower shell",
      "5": "Support structure",
      "6": "Upper carrier",
      "7": "Lower carrier",
      "8": "Upper coils",
      "9": "Lower coils",
      "10": "Flux lines",
      "11": "Power source",
      "12": "Life support",
      "13": "Flux controller",
      "14": "Crew positions"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Equatorial band",
        "short": "Equatorial band",
        "at": [
          -1.998,
          0.024,
          -0.128
        ],
        "basis": "model",
        "source": "Fig. 1 · outer edge",
        "text": "A narrow metallic band marks the widest part of the hull. Its finish and joining method are illustrative.",
        "cut": "full"
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Upper passage",
        "short": "Upper passage",
        "at": [
          0.012,
          0.818,
          -0.012
        ],
        "basis": "drawing",
        "source": "Fig. 1 · upper axis",
        "text": "The upper shaft passes through the inner shell toward the carrier. The drawing omits any seal or insulating interface.",
        "cut": "full"
      },
      {
        "n": "4a",
        "parent": "4",
        "name": "Lower passage",
        "short": "Lower passage",
        "at": [
          -0.014,
          -0.814,
          -0.012
        ],
        "basis": "drawing",
        "source": "Fig. 1 · lower axis",
        "text": "The lower motor drives through a corresponding central opening beneath the equipment bay.",
        "cut": "full"
      },
      {
        "n": "5a",
        "parent": "5",
        "name": "Upper motor",
        "short": "Upper motor",
        "at": [
          0.045,
          0.416,
          0.126
        ],
        "basis": "drawing",
        "source": "Fig. 1 · upper M",
        "text": "The upper of the two motors turns the upper carrier. The longitudinal grooves make the relative motion visible.",
        "cut": true
      },
      {
        "n": "5b",
        "parent": "5",
        "name": "Lower motor",
        "short": "Lower motor",
        "at": [
          -0.047,
          -0.44,
          0.123
        ],
        "basis": "drawing",
        "source": "Fig. 1 · lower M",
        "text": "A second motor lies below the deck. Its own shaft extends down toward the lower array.",
        "cut": true
      },
      {
        "n": "5c",
        "parent": "5",
        "name": "Deck joint",
        "short": "Deck joint",
        "at": [
          0.248,
          0.105,
          0
        ],
        "basis": "model",
        "source": "Fig. 1 · midplane",
        "text": "The center opening and collars distinguish the axial drive from the divided equipment and cabin decks.",
        "cut": "full"
      },
      {
        "n": "8a",
        "parent": "8",
        "name": "Polar winding",
        "short": "Polar winding",
        "at": [
          -0.454,
          1.013,
          -0.204
        ],
        "basis": "model",
        "source": "Fig. 1 · upper band",
        "text": "The innermost row places twelve solenoids around the top shaft. The leader follows a coil near the section face.",
        "cut": "full"
      },
      {
        "n": "8b",
        "parent": "8",
        "name": "Outer winding",
        "short": "Outer winding",
        "at": [
          1.612,
          0.382,
          -0.304
        ],
        "basis": "model",
        "source": "Fig. 1 · upper rim",
        "text": "The largest upper ring carries 28 coils. Their axes tilt with the shell contour. This distribution fills in missing depth information.",
        "cut": "full"
      },
      {
        "n": "9a",
        "parent": "9",
        "name": "Lower polar row",
        "short": "Lower polar row",
        "at": [
          -0.454,
          -1.013,
          -0.204
        ],
        "basis": "model",
        "source": "Fig. 1 · lower band",
        "text": "The innermost lower row mirrors the upper winding layout. The coil moves with the carrier below the deck.",
        "cut": "full"
      },
      {
        "n": "10a",
        "parent": "10",
        "name": "Upper contour",
        "short": "Upper contour",
        "at": [
          0.359,
          1.365,
          0
        ],
        "basis": "effect",
        "source": "above hull · Fig. 6",
        "text": "The blue contour marks the proposed lower-pressure region in front of the vehicle. It has no calibrated magnitude.",
        "sheet": 6
      },
      {
        "n": "10b",
        "parent": "10",
        "name": "Lower contour",
        "short": "Lower contour",
        "at": [
          -0.359,
          -1.365,
          0
        ],
        "basis": "effect",
        "source": "below hull · Fig. 6",
        "text": "The amber contour represents the proposed higher-pressure region behind the vehicle. A pressure difference remains hypothetical.",
        "sheet": 6
      },
      {
        "n": "11a",
        "parent": "11",
        "name": "Source array",
        "short": "Source array",
        "at": [
          0.554,
          -0.235,
          0.017
        ],
        "basis": "drawing",
        "source": "Fig. 1 · below right",
        "text": "Seven repeated upright elements echo the symbol drawn on top of the power source. Their internal functions are unspecified.",
        "cut": true
      },
      {
        "n": "12a",
        "parent": "12",
        "name": "Supply cylinders",
        "short": "Supply cylinders",
        "at": [
          -0.41,
          -0.411,
          0.026
        ],
        "basis": "drawing",
        "source": "Fig. 1 · below left",
        "text": "Five upright containers appear on the inner side of the supply bay. The drawing does not identify the individual contents.",
        "cut": true
      },
      {
        "n": "12b",
        "parent": "12",
        "name": "Stowage rack",
        "short": "Stowage rack",
        "at": [
          -0.966,
          -0.285,
          0.112
        ],
        "basis": "drawing",
        "source": "Fig. 1 · outer left bay",
        "text": "Four horizontal packages occupy the outboard part of the life-support area. The straps are illustrative.",
        "cut": true
      },
      {
        "n": "13a",
        "parent": "13",
        "name": "Control panel",
        "short": "Control panel",
        "at": [
          0.316,
          0.52,
          0.105
        ],
        "basis": "drawing",
        "source": "Fig. 1 · upper right desk",
        "text": "A thin upright panel faces the seated operator. Illuminated rows indicate controller activity only.",
        "cut": true
      },
      {
        "n": "14a",
        "parent": "14",
        "name": "Seat position",
        "short": "Seat position",
        "at": [
          -0.749,
          0.307,
          0.102
        ],
        "basis": "model",
        "source": "Fig. 1 · upper left cabin",
        "text": "A seat and pedestal replace the seated silhouette so that the control console remains visible.",
        "cut": "full"
      }
    ],
    "groups": [
      {
        "name": "Shell & drive",
        "ids": [
          "1a",
          "3a",
          "4a",
          "5a",
          "5b",
          "5c"
        ]
      },
      {
        "name": "Fields",
        "ids": [
          "8a",
          "8b",
          "9a",
          "10a",
          "10b"
        ]
      },
      {
        "name": "Equipment",
        "ids": [
          "11",
          "11a",
          "12a",
          "12b"
        ]
      },
      {
        "name": "Cabin",
        "ids": [
          "13",
          "13a",
          "14",
          "14a"
        ]
      }
    ]
  },
  "haisch": {
    "short": {
      "10": "Channel array",
      "22": "Gas pump",
      "24": "Water bath",
      "26": "Heat exchanger",
      "28": "Tubing",
      "41": "South edge",
      "42": "Lower wafer",
      "43": "Feed groove",
      "44": "Upper wafer",
      "45": "End seal",
      "46": "Platinum stripes",
      "47": "Inlet bore",
      "48": "Spacer ribs",
      "49": "Connector ring"
    },
    "extras": [
      {
        "n": "22a",
        "name": "Pump rotor",
        "parent": "22",
        "short": "Rotor",
        "at": [
          -0.33,
          -1.22,
          0.212
        ],
        "basis": "model",
        "text": "The vanes visualize motor activity. No specific pumping mechanism is drawn in Figure 2.",
        "source": "Fig. 2 · inside block 22"
      },
      {
        "n": "22b",
        "name": "Pump outlet fitting",
        "parent": "22",
        "short": "Outlet",
        "at": [
          -0.9,
          -1.22,
          0.1
        ],
        "basis": "model",
        "text": "This modeled coupling joins the pump housing to the line that leads up to the wafer.",
        "source": "Fig. 2 · loop connection"
      },
      {
        "n": "28a",
        "name": "Top feed line",
        "parent": "28",
        "short": "Feed line",
        "at": [
          -0.88,
          0.92,
          0.055
        ],
        "basis": "model",
        "text": "The drawn loop connects to the top inlet described for the bonded wafers. This bend routes the feed over the chip.",
        "source": "Figs. 2 and 4D"
      },
      {
        "n": "28b",
        "name": "Enclosure return line",
        "parent": "28",
        "short": "Return line",
        "at": [
          0.93,
          -0.68,
          0.055
        ],
        "basis": "model",
        "text": "The collection space feeds the right-hand line. Its route and fitting locations are illustrative.",
        "source": "Fig. 2 · return to pump"
      },
      {
        "n": "24a",
        "name": "Collection enclosure",
        "parent": "24",
        "short": "Enclosure",
        "at": [
          -1.16,
          0.67,
          -0.66
        ],
        "basis": "model",
        "text": "A sealed space around the chip captures gas from both outlet edges. The model shows it inside the bath.",
        "source": "Fig. 4 · accompanying description",
        "cut": true,
        "sheet": 3
      },
      {
        "n": "24b",
        "name": "Water jacket rim",
        "parent": "24",
        "short": "Jacket rim",
        "at": [
          -0.38,
          1.34,
          -0.29
        ],
        "basis": "model",
        "text": "The ring closes the modeled jacket around the absorption layer. This detail interprets the circular bath symbol.",
        "source": "Fig. 2 · outer boundary"
      },
      {
        "n": "24c",
        "name": "Inner jacket skin",
        "parent": "24",
        "short": "Inner skin",
        "at": [
          -1.275,
          -0.28,
          -0.38
        ],
        "basis": "model",
        "text": "The inner skin separates the gas space from the liquid. Its infrared transmission would need characterization.",
        "source": "Fig. 2 · inner boundary",
        "cut": true
      },
      {
        "n": "26a",
        "name": "Thermal connection",
        "parent": "26",
        "short": "Thermal link",
        "at": [
          0.916,
          0.367,
          0
        ],
        "basis": "model",
        "text": "The model uses a short coupling to show heat transfer from the bath to the output module.",
        "source": "Fig. 2 · connection to 26"
      },
      {
        "n": "26b",
        "name": "Exchanger fins",
        "parent": "26",
        "short": "Fins",
        "at": [
          1.574,
          0.58,
          0.265
        ],
        "basis": "model",
        "text": "Thin plates give the exchanger more surface area. The patent leaves the heat exchanger construction open.",
        "source": "Fig. 2 · block 26"
      },
      {
        "n": "42a",
        "name": "Lower trench",
        "parent": "42",
        "short": "Lower trench",
        "at": [
          -0.165,
          0.079,
          0.009
        ],
        "basis": "drawing",
        "text": "A recess in the lower substrate meets a matching recess above. Together they carry the incoming gas across the wafer.",
        "source": "Figs. 4C–D · beneath 43",
        "cut": true
      },
      {
        "n": "44a",
        "name": "Upper trench",
        "parent": "44",
        "short": "Upper trench",
        "at": [
          -0.78,
          0.396,
          0.059
        ],
        "basis": "drawing",
        "text": "The upper half of the transverse groove receives gas directly beneath the central bore.",
        "source": "Fig. 4D · above 43",
        "cut": true
      },
      {
        "n": "46a",
        "name": "Uncoated interval",
        "parent": "46",
        "short": "Bare interval",
        "at": [
          -0.7,
          0.174,
          0.456
        ],
        "basis": "drawing",
        "text": "Bare sapphire interrupts the metal pattern. The patent proposes that atoms would recover energy in these regions.",
        "source": "Fig. 4C · between stripes",
        "cut": true
      },
      {
        "n": "48a",
        "name": "Spacer bond plane",
        "parent": "48",
        "short": "Bond plane",
        "at": [
          -0.79,
          0.24,
          0.61
        ],
        "basis": "drawing",
        "text": "Deposits on opposing wafers meet halfway up each rib. Their contact holds the plates apart.",
        "source": "Fig. 4B · joined silica layers",
        "cut": true
      },
      {
        "n": "49a",
        "name": "Epoxy joint",
        "parent": "49",
        "short": "Adhesive joint",
        "at": [
          -0.281,
          0.486,
          0.06
        ],
        "basis": "drawing",
        "text": "An epoxy joint bonds the bottom of the inlet collar to the sapphire around the hole.",
        "source": "Fig. 4D · ring attachment",
        "cut": true
      },
      {
        "n": "10a",
        "name": "Working gas tracers",
        "parent": "10",
        "short": "Gas tracers",
        "at": [
          -0.52,
          0.24,
          0.351
        ],
        "basis": "effect",
        "text": "Blue marks illustrate gas motion through a lane. Their spacing and speed do not represent measured molecular motion.",
        "source": "Fig. 4A · gas route",
        "cut": true,
        "sheet": 3
      },
      {
        "n": "46b",
        "name": "Proposed radiation",
        "parent": "46",
        "short": "Emission",
        "at": [
          -0.163,
          0.223,
          0.516
        ],
        "basis": "effect",
        "text": "Amber highlights identify a proposed emission site. The drawing gives no measured spectrum for this wafer pair.",
        "source": "Fig. 4C · proposed transition",
        "cut": true
      }
    ],
    "groups": [
      {
        "name": "Recirculation",
        "ids": [
          "22",
          "22a",
          "22b",
          "28",
          "28a",
          "28b"
        ],
        "primary": "22"
      },
      {
        "name": "Collection",
        "ids": [
          "24",
          "24a",
          "24b",
          "24c",
          "26a",
          "26b"
        ],
        "primary": "24"
      },
      {
        "name": "Wafer inlet",
        "ids": [
          "43",
          "42a",
          "44a",
          "47",
          "49",
          "49a"
        ],
        "primary": "43"
      },
      {
        "name": "Channels",
        "ids": [
          "46",
          "46a",
          "46b",
          "48",
          "48a",
          "10a"
        ],
        "primary": "46"
      }
    ]
  },
  "tajmar": {
    "short": {
      "1": "Superconductors",
      "3": "Cryostat",
      "4": "Cryogen",
      "5": "Drive coils",
      "6": "Central well",
      "A": "Spin axis",
      "R": "Orbital axis",
      "g": "Proposed field"
    },
    "extras": [
      {
        "n": "1a",
        "parent": "1",
        "name": "Opposing rotor",
        "short": "Opposing rotor",
        "at": [
          -0.921,
          0.935,
          0
        ],
        "basis": "drawing",
        "source": "Fig. 6 · left body 1",
        "text": "The second rotor sits opposite the first. Pairing the bodies is intended to reduce imbalance as they orbit.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "1b",
        "parent": "1",
        "name": "Spin index",
        "short": "Spin index",
        "at": [
          0.921,
          0.937,
          0
        ],
        "basis": "model",
        "source": "Fig. 6 · right body 1",
        "text": "The brass-colored mark turns with the rim. It makes the local spin easier to distinguish from the slower orbit.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "1c",
        "parent": "1",
        "name": "Rotor hub",
        "short": "Rotor hub",
        "at": [
          0.921,
          0.706,
          0.135
        ],
        "basis": "model",
        "source": "Fig. 6 · ring center",
        "text": "This collar illustrates an attachment between the ring and its shaft. The drawing leaves the mounting method open.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "1d",
        "parent": "1",
        "name": "Outer track",
        "short": "Outer track",
        "at": [
          -0.922,
          0.702,
          0.298
        ],
        "basis": "model",
        "source": "Fig. 6 · rotor circumference",
        "text": "The rim shows the path swept by a point on the spinning body. Its proportions are illustrative.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "3a",
        "parent": "3",
        "name": "Outer jacket",
        "short": "Outer jacket",
        "at": [
          -1.532,
          0.74,
          -0.024
        ],
        "basis": "model",
        "source": "Fig. 6 · outer wall",
        "text": "The machined jacket gives the cold vessel an exterior shell. Its blue finish and segmented surface are visual choices.",
        "cut": "full"
      },
      {
        "n": "3b",
        "parent": "3",
        "name": "Insulation gap",
        "short": "Insulation gap",
        "at": [
          1.435,
          -0.54,
          -0.011
        ],
        "basis": "model",
        "source": "Fig. 6 · wall section",
        "text": "The pale strip stands for insulation between two skins. No insulation stack or thickness is specified.",
        "cut": "full"
      },
      {
        "n": "3c",
        "parent": "3",
        "name": "Closure flange",
        "short": "Closure flange",
        "at": [
          -1.477,
          1.278,
          -0.22
        ],
        "basis": "model",
        "source": "Fig. 6 · upper perimeter",
        "text": "The upper flange and fasteners illustrate a removable closure. Figure 6 leaves the sealing interface open.",
        "cut": "full"
      },
      {
        "n": "4a",
        "parent": "4",
        "name": "Liquid surface",
        "short": "Liquid surface",
        "at": [
          0.149,
          0.054,
          -0.146
        ],
        "basis": "drawing",
        "source": "Fig. 6 · top of region 4",
        "text": "The flat boundary separates the cryogen inventory from the upper volume. The moving speckles illustrate evaporation.",
        "cut": "full"
      },
      {
        "n": "5a",
        "parent": "5",
        "name": "Upper winding",
        "short": "Upper winding",
        "at": [
          -0.921,
          1.11,
          0.122
        ],
        "basis": "drawing",
        "source": "Fig. 6 · upper coil 5",
        "text": "The upper element faces the rotor edge across a narrow gap. Amber pulses indicate excitation.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "5b",
        "parent": "5",
        "name": "Lower winding",
        "short": "Lower winding",
        "at": [
          0.921,
          0.3,
          0.113
        ],
        "basis": "drawing",
        "source": "Fig. 6 · lower coil 5",
        "text": "A matching coil sits beneath the rotating body. The mount carries the pair with the local spin axis.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "5c",
        "parent": "5",
        "name": "Coil frame",
        "short": "Coil frame",
        "at": [
          1.262,
          0.961,
          0
        ],
        "basis": "model",
        "source": "Fig. 6 · outboard of coils",
        "text": "The illustrated bracket links the two coil mounts and keeps them clear of the rim. Its geometry is inferred.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      },
      {
        "n": "6a",
        "parent": "6",
        "name": "Well floor",
        "short": "Well floor",
        "at": [
          0.162,
          0.308,
          -0.04
        ],
        "basis": "drawing",
        "source": "Fig. 6 · base of recess 6",
        "text": "The well has a closed bottom above the fluid reservoir. It separates the test space from the bath.",
        "cut": "full"
      },
      {
        "n": "6b",
        "parent": "6",
        "name": "Well lip",
        "short": "Well lip",
        "at": [
          0.409,
          1.362,
          -0.062
        ],
        "basis": "model",
        "source": "Fig. 6 · mouth of recess 6",
        "text": "The machined rim defines the opening. The drawing shows no prescribed lip geometry.",
        "cut": "full"
      },
      {
        "n": "Ra",
        "parent": "R",
        "name": "Carrier post",
        "short": "Carrier post",
        "at": [
          -0.597,
          0.501,
          0.076
        ],
        "basis": "model",
        "source": "Fig. 6 · inside orbital path",
        "text": "The post supports the inner shaft end. The illustrated bearing and carrier assembly would move together about R.",
        "cut": true,
        "zoom": 1.14,
        "target": [
          0,
          0.576,
          0
        ]
      }
    ],
    "groups": [
      {
        "name": "Rotors",
        "ids": [
          "1",
          "1a",
          "1b",
          "1c",
          "1d",
          "A"
        ]
      },
      {
        "name": "Drive",
        "ids": [
          "5",
          "5a",
          "5b",
          "5c",
          "R",
          "Ra"
        ]
      },
      {
        "name": "Cooling",
        "ids": [
          "3",
          "3a",
          "3b",
          "3c",
          "4",
          "4a"
        ]
      },
      {
        "name": "Test volume",
        "ids": [
          "6",
          "6a",
          "6b",
          "g"
        ]
      }
    ]
  },
  "white": {
    "short": {
      "102": "First wall",
      "104": "Second wall",
      "106": "Antenna",
      "108": "Cavity gap",
      "208": "Substrate",
      "G": "Common ground",
      "IN": "Signal lead",
      "REF": "Reference lead",
      "V": "Oscilloscope"
    },
    "extras": [
      {
        "n": "102a",
        "name": "First wall inner face",
        "parent": "102",
        "short": "Inner face",
        "at": [
          -1.466,
          0.34,
          0.585
        ],
        "basis": "drawing",
        "text": "The first conducting surface faces the central pickup across a dielectric gap. Its blue highlight identifies the common reference.",
        "source": "Fig. 1 · wall 102"
      },
      {
        "n": "102b",
        "name": "First wall foot",
        "parent": "102",
        "short": "Wall contact",
        "at": [
          -1.51,
          -0.619,
          0.55
        ],
        "basis": "model",
        "text": "The gold foot depicts electrical contact between the first wall and its reference trace.",
        "source": "Fig. 1 · modeled ground contact"
      },
      {
        "n": "104a",
        "name": "Second wall contact",
        "parent": "104",
        "short": "Second contact",
        "at": [
          -0.53,
          -0.619,
          0.534
        ],
        "basis": "model",
        "text": "This foot links wall 104 to the same reference bus. The rear opening in the cutaway is solely for visibility.",
        "source": "Fig. 1 · modeled ground contact"
      },
      {
        "n": "104b",
        "name": "Exposed wall section",
        "parent": "104",
        "short": "Cut edge",
        "at": [
          -0.529,
          -0.406,
          0.156
        ],
        "basis": "model",
        "text": "The step shows where the near wall has been cut away for viewing. Choose Whole cell to restore the complete plate.",
        "source": "Fig. 1 · cut through 104",
        "cut": true
      },
      {
        "n": "106a",
        "name": "Antenna bridge",
        "parent": "106",
        "short": "Top bridge",
        "at": [
          -1.02,
          0.68,
          0.25
        ],
        "basis": "drawing",
        "text": "A shared top bar joins the three antenna elements so a single wire can sample their common potential.",
        "source": "Fig. 1 · top of 106"
      },
      {
        "n": "106b",
        "name": "Front antenna leg",
        "parent": "106",
        "short": "Front leg",
        "at": [
          -1.017,
          0.028,
          0.559
        ],
        "basis": "drawing",
        "text": "One of the three rectangular elements shown in the schematic. Its spacing from the walls matches the other legs.",
        "source": "Fig. 1 · nearest pillar"
      },
      {
        "n": "106c",
        "name": "Rear antenna leg",
        "parent": "106",
        "short": "Rear leg",
        "at": [
          -1.02,
          0.362,
          -0.516
        ],
        "basis": "drawing",
        "text": "The third leg stands in the same plane as the other two. The end of the bridge connects it to the signal node.",
        "source": "Fig. 1 · far pillar"
      },
      {
        "n": "108a",
        "name": "Potential contrast",
        "parent": "108",
        "short": "Potential tint",
        "at": [
          -1.302,
          0.233,
          0.515
        ],
        "basis": "effect",
        "text": "The colors distinguish the wall and antenna potentials that White proposes. The moving bands do not represent an observed flow.",
        "source": "Fig. 1 · electrical interpretation",
        "cut": true
      },
      {
        "n": "208a",
        "name": "Insulating surface",
        "parent": "208",
        "short": "Insulator",
        "at": [
          -1.305,
          -0.667,
          0.39
        ],
        "basis": "drawing",
        "text": "Insulation separates the antenna from the wall network, even though all three electrodes share one support.",
        "source": "Fig. 2 · support layer"
      },
      {
        "n": "208b",
        "name": "Isolated pillar landings",
        "parent": "208",
        "short": "Isolated pads",
        "at": [
          -1.02,
          -0.667,
          0.552
        ],
        "basis": "model",
        "text": "The three pads support the legs and stop short of the wall traces. Their size and shape illustrate the electrical separation.",
        "source": "Figs. 1–2 · modeled landing areas"
      },
      {
        "n": "Ga",
        "name": "Wall reference rails",
        "parent": "G",
        "short": "Wall rails",
        "at": [
          -1.545,
          -0.664,
          0.69
        ],
        "basis": "model",
        "text": "The conductor beneath each wall runs to a front bridge across the substrate. The illustrated routing keeps it separate from the pickup.",
        "source": "Fig. 1 · shared reference"
      },
      {
        "n": "INa",
        "name": "Pickup contact",
        "parent": "IN",
        "short": "Pickup contact",
        "at": [
          -1.02,
          0.724,
          0.029
        ],
        "basis": "model",
        "text": "A central fitting represents the signal connection on the upper bridge. Its dimensions are illustrative.",
        "source": "Fig. 1 · conductor to bridge"
      },
      {
        "n": "REFa",
        "name": "Reference connector",
        "parent": "REF",
        "short": "Return jack",
        "at": [
          0.464,
          -0.403,
          0.062
        ],
        "basis": "model",
        "text": "The lower socket accepts the reference connection. The original diagram uses a terminal symbol.",
        "source": "Fig. 1 · grounded terminal"
      },
      {
        "n": "Va",
        "name": "Display graticule",
        "parent": "V",
        "short": "Screen grid",
        "at": [
          1.12,
          0.263,
          0.467
        ],
        "basis": "model",
        "text": "A reference grid makes the relative height of the trace visible. It has no calibrated time or voltage divisions.",
        "source": "Fig. 1 · instrument display"
      },
      {
        "n": "Vb",
        "name": "Instrument controls",
        "parent": "V",
        "short": "Controls",
        "at": [
          1.7,
          0.32,
          0.557
        ],
        "basis": "model",
        "text": "The dial and keys suggest controls for a bench oscilloscope. The patent only shows the instrument schematically.",
        "source": "Fig. 1 · modeled enclosure"
      },
      {
        "n": "Vc",
        "name": "Illustrative voltage trace",
        "parent": "V",
        "short": "DC trace",
        "at": [
          1.3,
          -0.048,
          0.469
        ],
        "basis": "effect",
        "text": "A moving sweep draws a constant offset relative to the grid center. No measured output is encoded in the animation.",
        "source": "Fig. 1 · signal illustration"
      }
    ],
    "groups": [
      {
        "name": "Wall contacts",
        "ids": [
          "102",
          "102a",
          "102b",
          "104",
          "104a",
          "104b"
        ],
        "primary": "102"
      },
      {
        "name": "Pickup",
        "ids": [
          "106",
          "106a",
          "106b",
          "106c",
          "108",
          "108a"
        ],
        "primary": "106"
      },
      {
        "name": "Substrate",
        "ids": [
          "208",
          "208a",
          "208b",
          "G",
          "Ga"
        ],
        "primary": "208"
      },
      {
        "name": "Leads",
        "ids": [
          "IN",
          "INa",
          "REF",
          "REFa"
        ],
        "primary": "IN"
      },
      {
        "name": "Readout",
        "ids": [
          "V",
          "Va",
          "Vb",
          "Vc"
        ],
        "primary": "V"
      }
    ]
  },
  "mcguire": {
    "short": {
      "120": "Vacuum enclosure",
      "130": "Center coil",
      "140": "Internal coil pair",
      "150": "Outer coils",
      "160": "Mirror coils",
      "170": "Heat injectors",
      "310": "Plasma",
      "510": "Field sheath",
      "710": "Winding pack",
      "720": "Inner shield",
      "730": "Thin layer",
      "740": "Coil shield",
      "750": "Support stalks",
      "810": "Inner blanket",
      "820": "Outer blanket"
    },
    "extras": [
      {
        "n": "120a",
        "parent": "120",
        "name": "First end",
        "short": "First end",
        "at": [
          -1.97,
          0.194,
          0
        ],
        "basis": "drawing",
        "text": "The left end narrows around the axis. The patent calls this end 320.",
        "source": "Fig. 3B · 320",
        "sheet": 4
      },
      {
        "n": "120b",
        "parent": "120",
        "name": "Second end",
        "short": "Second end",
        "at": [
          1.973,
          0.188,
          0
        ],
        "basis": "drawing",
        "text": "The chamber on the opposite side of the mirror coil terminates at end 330. The small recess follows the perspective drawing.",
        "source": "Fig. 3B · 330",
        "sheet": 4
      },
      {
        "n": "120c",
        "parent": "120",
        "name": "End foot",
        "short": "End foot",
        "at": [
          -1.795,
          -1.158,
          -0.69
        ],
        "basis": "drawing",
        "text": "An inclined leg at the narrow end transfers its share of the vessel load to a mounting foot.",
        "source": "Fig. 3A · end supports"
      },
      {
        "n": "120d",
        "parent": "120",
        "name": "Center skid",
        "short": "Center skid",
        "at": [
          0.32,
          -1.18,
          -0.684
        ],
        "basis": "drawing",
        "text": "A flat mounting rail spans the lower center of the enclosure. The model adds schematic fasteners.",
        "source": "Fig. 3A · lower rails"
      },
      {
        "n": "810a",
        "parent": "810",
        "name": "Blanket interfaces",
        "short": "Blanket interfaces",
        "at": [
          -0.28,
          0.801,
          0
        ],
        "basis": "drawing",
        "text": "The repeated gold lines mark the planes between the blanket portions. Figure 8 gives the thin layers the same reference as the coil layer.",
        "source": "Fig. 8 · 730 and 810",
        "cut": true
      },
      {
        "n": "820a",
        "parent": "820",
        "name": "External lugs",
        "short": "External lugs",
        "at": [
          0.486,
          0.935,
          -0.462
        ],
        "basis": "drawing",
        "text": "Small pierced tabs rise from the outside of the vessel. The perspective does not assign them a load rating or a particular task.",
        "source": "Fig. 3A · upper tabs",
        "sheet": 3
      },
      {
        "n": "150a",
        "parent": "150",
        "name": "Barrel ring",
        "short": "Barrel ring",
        "at": [
          -0.722,
          1.04,
          0
        ],
        "basis": "drawing",
        "text": "One of the two largest outer coils wraps the cylindrical part of the chamber.",
        "source": "Fig. 5 · 150",
        "sheet": 10
      },
      {
        "n": "150b",
        "parent": "150",
        "name": "Shoulder ring",
        "short": "Shoulder ring",
        "at": [
          1.071,
          0.798,
          0
        ],
        "basis": "drawing",
        "text": "The next coil follows the reduced radius at the shoulder. Its counterpart sits at the same distance from the opposite end.",
        "source": "Fig. 5 · 150",
        "sheet": 10
      },
      {
        "n": "160a",
        "parent": "160",
        "name": "Left mirror",
        "short": "Left mirror",
        "at": [
          -1.31,
          0.535,
          0
        ],
        "basis": "drawing",
        "text": "The first mirror ring sits between the wide outer coil set and end 320. Its axis passes through both suspended coils.",
        "source": "Fig. 5 · 160A"
      },
      {
        "n": "160b",
        "parent": "160",
        "name": "Right mirror",
        "short": "Right mirror",
        "at": [
          1.31,
          0.535,
          0
        ],
        "basis": "drawing",
        "text": "The second mirror ring surrounds the narrower body near end 330. The drawing shows a matching pair.",
        "source": "Fig. 5 · 160B"
      },
      {
        "n": "140a",
        "parent": "140",
        "name": "Left toroid",
        "short": "Left toroid",
        "at": [
          -0.577,
          -0.474,
          0
        ],
        "basis": "drawing",
        "text": "The cut plane crosses both sides of a single ring. In Axial section the two left winding packs belong to this same coil.",
        "source": "Fig. 3B · 140A",
        "cut": true
      },
      {
        "n": "140b",
        "parent": "140",
        "name": "Right toroid",
        "short": "Right toroid",
        "at": [
          0.577,
          0.664,
          0
        ],
        "basis": "drawing",
        "text": "The second internal coil sits opposite the first across the midpoint. Its aperture opens along the reactor axis.",
        "source": "Fig. 3B · 140B",
        "cut": true
      },
      {
        "n": "750a",
        "parent": "750",
        "name": "Support junction",
        "short": "Support junction",
        "at": [
          -0.577,
          0.694,
          -0.06
        ],
        "basis": "model",
        "text": "The reconstruction offsets the stalks to reach the toroid. The patent supplies a local section without a full attachment drawing.",
        "source": "Fig. 7 · inferred route of 750",
        "cut": true
      },
      {
        "n": "170a",
        "parent": "170",
        "name": "Beam passage",
        "short": "Beam passage",
        "at": [
          -0.323,
          1,
          0
        ],
        "basis": "drawing",
        "text": "The open channel points into the central volume. A beam source would extend beyond the port shown here.",
        "source": "Fig. 5 · 170",
        "cut": "full"
      },
      {
        "n": "170b",
        "parent": "170",
        "name": "Port collar",
        "short": "Port collar",
        "at": [
          0.337,
          1.05,
          0.11
        ],
        "basis": "model",
        "text": "A flange marks where the inclined tube meets the outer shell. Its joint and finish are inferred.",
        "source": "Fig. 3A · interpreted port joint",
        "sheet": 3
      },
      {
        "n": "310a",
        "parent": "310",
        "name": "Side well",
        "short": "Side well",
        "at": [
          -0.79,
          0,
          0
        ],
        "basis": "effect",
        "text": "The smaller purple lobe indicates one of the two outer magnetic wells proposed on either side of the central well.",
        "source": "Fig. 6 · outer well",
        "cut": true,
        "sheet": 11
      },
      {
        "n": "310b",
        "parent": "310",
        "name": "Point cusp",
        "short": "Point cusp",
        "at": [
          1.34,
          0,
          0
        ],
        "basis": "effect",
        "text": "A narrow trace along the axis marks where particles could escape the proposed confinement field.",
        "source": "Fig. 5 · central axis at the right mirror",
        "cut": true
      },
      {
        "n": "170c",
        "parent": "170",
        "name": "Beam tracer",
        "short": "Beam tracer",
        "at": [
          0.176,
          0.317,
          0
        ],
        "basis": "effect",
        "text": "The moving cyan highlights indicate a possible neutral beam path. The patent leaves the beam transport system open.",
        "source": "Fig. 5 · illustrative beam axis",
        "cut": true
      }
    ],
    "groups": [
      {
        "name": "Enclosure",
        "ids": [
          "120a",
          "120b",
          "120c",
          "120d",
          "810a",
          "820a"
        ]
      },
      {
        "name": "Outer rings",
        "ids": [
          "150a",
          "150b",
          "160a",
          "160b"
        ]
      },
      {
        "name": "Inner rings",
        "ids": [
          "140a",
          "140b",
          "750a"
        ]
      },
      {
        "name": "Heat & plasma",
        "ids": [
          "170a",
          "170b",
          "170c",
          "310a",
          "310b"
        ]
      }
    ]
  }
};
