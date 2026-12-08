/**
 * "20+ Interdisciplinary Module" tabs on the Makerspace Masters and Masters X pages
 * (components/sections/innovation-modules/InterdisciplinaryModules.jsx).
 *
 * Each card points at a card of the Innovation Modules catalogue (data/innovation-modules.js)
 * by `heading`, within `module`; the modal content (title, image, tools, outcomes)
 * comes from there. A card can override any of those fields, and a card that is not
 * in the catalogue gives them all. `text` is the one-line summary shown on the card.
 * `id` becomes the tab ids (`pills-<id>`, `pills-<id>-tab`).
 */
export const mastersModules = [
  {
    module: "Wood Work",
    tab: "Wood Work",
    id: "wood-work",
    image: "/images/makerspace/carpenter-works.png",
    title: "Wood Work",
    text: "Blending heritage skills with modern methods.",
    cards: [
      {
        heading: "Wood Turning",
        text: "Hand-eye coordination development enhancement",
      },
      {
        heading: "Carpentry",
        text: "Traditional craftsmanship skill development",
      },
      {
        heading: "Joinery & Cabinet Making",
        text: "Professional woodworking standard understanding",
      },
      {
        heading: "Wood Carving",
        text: "Three-dimensional artistic expression enhancement",
      },
      {
        heading: "CNC Woodworking",
        text: "Computer-controlled manufacturing skill development",
      },
    ],
    didYouKnow: "The first CNC machines were developed in the 1950s and now they're in classrooms!",
  },
  {
    module: "Metal Work",
    tab: "Metal Work",
    id: "metal-work",
    image: "/images/index/modules/metal/blacksmithing.png",
    title: "Metal Work",
    text: "Blending heritage skills with modern methods.",
    cards: [
      {
        heading: "Blacksmithing",
        text: "Master traditional metalworking and heat treatment.",
      },
      {
        heading: "Sheet Metal Fabrication",
        text: "Excel in sheet forming and fabrication.",
      },
      {
        heading: "Jewellery Making",
        text: "Develop fine metalworking and jewelry design skills.",
        title: "Jewelry Making",
        alt: "Jewelry Making",
        image: "/images/index/modules/metal/jewelry_making.png",
        tools:
          "Jewelry Tools, Precious Metals, Soldering Equipment, Polishing Systems, Stone Setting, Design Software",
        outcomes:
          "Fine metalworking skill development, Artistic jewelry design abilities, Precision crafting technique mastery, Luxury craft understanding enhancement",
      },
      {
        heading: "CNC Metal Cutting",
        text: "Master automated metal processing & precision cutting.",
      },
      {
        heading: "Welding",
        text: "Master metal joining and fabrication skills.",
      },
    ],
    didYouKnow: "The first CNC machines were developed in the 1950s and now they're in classrooms!",
  },
  {
    module: "Reverse Engineering",
    tab: "Reverse Engineering",
    id: "reverse-engineering",
    image: "/images/index/modules/design/3d_scanning.png",
    title: "Reverse Engineering",
    text: "Decoding existing designs to reimagine & innovate.",
    cards: [
      {
        heading: "3D Scanning",
        text: "Capturing physical geometry to digital model",
      },
      {
        heading: "Product Disassembly",
        text: "Understanding component relationships & function",
      },
      {
        heading: "Functional Prototyping",
        text: "Engineering analysis for usability & assembly",
      },
      {
        heading: "CAD Modeling",
        text: "Rebuilding precise CAD models from scanned data",
      },
      {
        heading: "Industrial Replication",
        text: "Manufacturing process understanding development",
      },
    ],
    didYouKnow: "The first CNC machines were developed in the 1950s and now they're in classrooms!",
  },
  {
    module: "Mechatronics",
    tab: "Mechatronics",
    id: "mechatronics",
    image: "/images/index/modules/robotics/automation_systems.png",
    title: "MechaTronics",
    text: "Combining mechanics, electronics, and computing for smart systems.",
    cards: [
      {
        heading: "Robotics",
        text: "Robot assembly, programming logic, sensor integration",
      },
      {
        heading: "Automation Systems",
        text: "System design, control programming, process optimization",
      },
      {
        heading: "Sensors & Actuators",
        text: "Circuit building, signal processing, component testing",
      },
      {
        heading: "IoT in Mechatronics",
        text: "Network setup, data transmission, remote control",
      },
      {
        heading: "AI in Mechatronics",
        text: "AI programming, machine learning, pattern recognition",
      },
    ],
    didYouKnow: "The first CNC machines were developed in the 1950s and now they're in classrooms!",
  },
  {
    module: "Clay Art",
    tab: "Clay Art",
    id: "clay-art",
    image: "/images/index/modules/clay/modeling.png",
    title: "BuildLab – Clay Module",
    text: "Hands-on exploration of clay modeling, sculpting, pottery, and glazing to blend creativity with craftsmanship.",
    cards: [
      {
        heading: "Modelling",
        text: "Exploring form and structure through clay shaping.",
      },
      {
        heading: "Pottery",
        text: "Mastering the art of wheel throwing and glazing.",
      },
      {
        heading: "Sculpting",
        text: "Building expressive 3D forms with precision and imagination.",
        tools: "Clay Wedges, Detail Brushes, Carving Knives, Smoothing Ribs, Work Boards",
      },
      {
        heading: "Surface Decoration",
        text: "Enhancing textures and colors for artistic finishes.",
      },
      {
        heading: "Glazing & Firing",
        text: "Understanding the science of finishes and firing processes.",
      },
    ],
    didYouKnow: "The world’s oldest known pottery was made in Japan over 16,000 years ago.",
  },
  {
    module: "Building Blocks",
    tab: "Building Blocks",
    id: "building",
    image: "/images/index/modules/building/lego.png",
    title: "Building Lab",
    text: "Hands-on creativity through engineering, design, and movement systems.",
    cards: [
      {
        heading: "LEGO Engineering",
        text: "Creative systems built from imagination and logic",
      },
      {
        heading: "Structural Design",
        text: "Exploring the balance of strength, shape, and structure",
      },
      {
        heading: "Architecture Modeling",
        text: "Designing scaled-down models of real-world spaces",
      },
      {
        heading: "Mechanical Joints",
        text: "Learning how motion and force connect through design",
      },
      {
        heading: "Kinetic Structures",
        text: "Exploring movement and balance through active models",
      },
    ],
    didYouKnow: "The first LEGO Technic set was released in 1977 — sparking generations of future engineers!",
  },
  {
    module: "Stop Motion Animation",
    tab: "Stop Motion Animation",
    id: "stop-motion",
    image: "/images/index/modules/motion/claymation.png",
    title: "Visual Lab",
    text: "Bringing imagination to life through motion, animation, and digital storytelling.",
    cards: [
      {
        heading: "Claymation",
        text: "Animating stories frame by frame using clay figures and imagination",
      },
      {
        heading: "Paper Cut Animation",
        text: "Crafting animated stories using paper, precision, and light",
      },
      {
        heading: "Pixelation",
        text: "Bringing real people to life through frame-by-frame filmmaking",
      },
      {
        heading: "Object Animation",
        text: "Making ordinary objects tell extraordinary stories",
      },
      {
        heading: "Motion Capture",
        text: "Exploring advanced animation with sensors and digital movement",
      },
    ],
    didYouKnow: "Motion capture technology was first used in the 1980s for character animation in Industry!",
  },
  {
    module: "Papier Mache",
    tab: "Papier Mache",
    id: "papier-mache",
    image: "/images/index/modules/papier/traditional.png",
    title: "Papier Mâché Lab",
    text: "Discover creativity through paper sculpting, layering, and molding — transforming imagination into art.",
    cards: [
      {
        heading: "Traditional Papier",
        text: "Learn paper layering, molding, and paste techniques",
      },
      {
        heading: "Layering Techniques",
        text: "Master systematic layering and structural building",
      },
      {
        heading: "Sculptural Papier",
        text: "Shape and sculpt intricate paper-based art forms",
      },
      {
        heading: "Mask Making",
        text: "Design expressive and wearable paper masks",
      },
      {
        heading: "Functional Art",
        text: "Combine design and utility to make paper-based creations",
      },
    ],
    didYouKnow: "Papier Mâché has been used since 15th century from masks, furniture and even armor!",
  },
  {
    module: "Audio-Video-Radio",
    tab: "Audio-Video-Radio",
    id: "audio-video",
    image: "/images/index/modules/av/podcasting.png",
    title: "Audio Visual Lab",
    text: "Explore storytelling through sound, visuals, and live production. Learn how media shapes narratives and connects ideas.",
    cards: [
      {
        heading: "Podcasting",
        text: "Create and record your own digital audio shows",
      },
      {
        heading: "Sound Editing",
        text: "Mix, enhance, and create immersive audio tracks",
      },
      {
        heading: "Video Production",
        text: "Plan, shoot, and edit compelling visual stories",
      },
      {
        heading: "Live Broadcasting",
        text: "Stream, mix, and manage live digital productions",
      },
      {
        heading: "Foley Art",
        text: "Recreate real-world sounds for movies and videos",
      },
    ],
    didYouKnow: "The first live radio broadcast happened in 1906 — and it changed storytelling forever.",
  },
  {
    module: "Print & Packaging",
    tab: "Print & Packaging",
    id: "print",
    image: "/images/index/modules/print/design.png",
    title: "Print Lab",
    text: "Hands-on creativity in graphic design, printing, packaging, and branding techniques.",
    cards: [
      {
        heading: "Graphic Design for Print",
        text: "Designing layouts, typography, and color for print media",
        tools:
          "Design Software, Color Printers, Graphics Tablets, Style Guides, Font Libraries, Template Collections",
        outcomes:
          "Visual communication skill development, Design thinking principle building, Digital creativity tool enhancement, Professional marketing material creation",
      },
      {
        heading: "Packaging Prototyping",
        text: "Building and testing functional packaging solutions",
        tools:
          "Cardboard Materials, Cutting Tools, Design Templates, Assembly Tools, Measuring Equipment, Prototype Software",
        outcomes:
          "Product design thinking development, Practical engineering skill building, Problem-solving creativity ability enhancement, Functional packaging solution creation",
      },
      {
        heading: "Offset & Digital Printing",
        text: "Mastering printing techniques and quality control",
        tools:
          "Printing Presses, Digital Printers, Color Systems, Paper Stocks, Finishing Tools, Quality Equipment",
        outcomes:
          "Professional printing process understanding, Technical production skill development, Quality control ability building, High-quality printed material creation",
      },
      {
        heading: "Eco-Friendly Packaging",
        text: "Designing sustainable and environmentally conscious packaging",
        tools:
          "Sustainable Materials, Bio-degradable Supplies, Recycling Tools, Green Chemistry, Testing Equipment, Design Software",
        outcomes:
          "Environmental responsibility awareness development, Sustainable design thinking building, Material science understanding enhancement, Eco-conscious packaging solution creation",
      },
      {
        heading: "Branding & Labeling",
        text: "Creating and applying professional brand identity and labels",
        tools:
          "Design Software, Label Printers, Brand Templates, Color Systems, Typography Tools, Application Equipment",
        outcomes:
          "Brand identity skill development, Marketing communication ability building, Visual design principle enhancement, Professional branding system creation",
      },
    ],
    didYouKnow: "Printing technology, since the 15th century, revolutionized information sharing!",
  },
  {
    module: "Aero Modelling",
    tab: "Aero Modelling",
    id: "aero",
    image: "/images/index/modules/aviation/gliders_paper_planes.png",
    title: "Aviation Lab",
    text: "Explore aerodynamics, flight mechanics, drones, and flight simulations through hands-on experiments.",
    cards: [
      {
        heading: "Gliders & Paper Planes",
        text: "Understanding aerodynamics and flight testing with paper models",
      },
      {
        heading: "RC Aircraft",
        text: "Assembling and flying remote-controlled aircraft",
      },
      {
        heading: "Drone Technology",
        text: "Autonomous flight, programming, and modern drone systems",
      },
      {
        heading: "Wind Tunnel Testing",
        text: "Analyzing aerodynamics and testing models under controlled airflow",
      },
      {
        heading: "Flight Simulation",
        text: "Hands-on simulator training for flight planning and performance analysis",
      },
    ],
    didYouKnow: "From 1903’s first powered flight to modern drones, the same aerodynamic principles apply",
  },
  {
    module: "Resin Art",
    tab: "Resin Art",
    id: "resin",
    image: "/images/index/modules/resin/epoxy_casting.png",
    title: "Resin Lab",
    text: "Explore epoxy casting, jewelry making, 3D sculpting, molding, and resin painting for creative projects.",
    cards: [
      {
        heading: "Epoxy Resin Casting",
        text: "Learn mixing, mold-making, and artistic casting techniques",
      },
      {
        heading: "Resin Jewelry Making",
        text: "Create fine resin jewelry with color theory and precision",
      },
      {
        heading: "3D Resin Sculpting",
        text: "Master sculpting, detail adding, and curing techniques",
      },
      {
        heading: "Resin Molding",
        text: "Learn molding, demolding, and quality control techniques",
      },
      {
        heading: "Resin Painting",
        text: "Explore fluid art, color blending, and resin painting techniques",
      },
    ],
    didYouKnow:
      "Popular since the early 2000s, resin art is now used in jewelry, sculpture, and DIY projects.",
  },
  {
    module: "Origami",
    tab: "Origami",
    id: "origami",
    image: "/images/index/modules/origami/traditional.png",
    title: "Origami Lab",
    text: "Learn traditional and modern origami techniques including modular origami, tessellations, kirigami, and origami engineering.",
    cards: [
      {
        heading: "Traditional Origami",
        text: "Master precision folding, pattern following, and crease sharpening",
      },
      {
        heading: "Modular Origami",
        text: "Assemble complex units and create intricate geometric structures",
      },
      {
        heading: "Tessellations",
        text: "Explore pattern repetition, grid planning, and symmetry control",
      },
      {
        heading: "Kirigami",
        text: "Master cut planning, pop-up design, and fold integration",
      },
      {
        heading: "Origami Engineering",
        text: "Learn math application, mechanical folds, and functional design creation",
      },
    ],
    didYouKnow: "Origami, a centuries-old Japanese art, inspires math, engineering, and modern design.",
  },
  {
    module: "AR/VR",
    tab: "AR/VR",
    id: "ar-vr",
    image: "/images/index/modules/vr/augmented.png",
    title: "VR & AR Lab",
    text: "Explore immersive technologies with AR app development, VR simulations, 3D environment design, haptic systems, and mixed reality experiences.",
    cards: [
      {
        heading: "AR App Development",
        text: "Learn AR programming, 3D object tracking, and UI design",
      },
      {
        heading: "VR Simulation Build",
        text: "Create immersive virtual environments and experiences",
      },
      {
        heading: "3D Environment Design",
        text: "Master environment building, spatial audio, and navigation design",
      },
      {
        heading: "Haptic System Setup",
        text: "Learn touch programming, force feedback, and sensor integration",
      },
      {
        heading: "Mixed Reality Design",
        text: "Combine physical & digital elements for hybrid experiences",
      },
    ],
    didYouKnow: "VR & AR are used in gaming, education, healthcare, and industrial training.",
  },
  {
    module: "Digital Fabrication - Laser",
    tab: "Digital Fabrication",
    id: "fabrication",
    image: "/images/index/modules/laser/laser-engraving.png",
    title: "Laser Lab",
    text: "Master precision laser techniques including engraving, cutting, 3D layering, vector designing, and multi-material engraving for professional fabrication.",
    cards: [
      {
        heading: "Laser Engraving",
        text: "Precision engraving, vector prep, and material setting",
      },
      {
        heading: "Laser Cutting",
        text: "Cut path planning, material handling, edge finishing",
      },
      {
        heading: "3D Layering",
        text: "Layer assembly, alignment control, adhesive methods",
      },
      {
        heading: "Vector Designing",
        text: "Vector creation, path optimization, scale management",
      },
      {
        heading: "Acrylic & Wood Engraving",
        text: "Material selection, depth control, surface finishing",
      },
    ],
    didYouKnow: "Laser technology engraves materials with micron-level precision for prototyping.",
  },
  {
    module: "3D Printing",
    tab: "3D Printing",
    id: "3d-printing",
    image: "/images/index/modules/3dprinting/fdm.png",
    title: "3D Printing Lab",
    text: "Learn modern additive manufacturing techniques including FDM, SLA, SLS, Resin Printing, and Bioprinting for industrial and biotech applications.",
    cards: [
      {
        heading: "Fused Deposition Modeling (FDM)",
        text: "Model slicing, filament handling, print calibration",
      },
      {
        heading: "Stereolithography (SLA)",
        text: "Resin printing, UV curing, post-processing",
      },
      {
        heading: "Selective Laser Sintering (SLS)",
        text: "Powder handling, laser sintering, part extraction",
      },
      {
        heading: "Resin Printing",
        text: "Resin preparation, layer curing, safety protocol",
      },
      {
        heading: "Bioprinting",
        text: "Bio-ink handling, cell culturing, sterile technique",
      },
    ],
    didYouKnow: "3D printing creates complex geometries beyond traditional manufacturing.",
  },
  {
    module: "Sublimation Printing",
    tab: "Sublimation Printing",
    id: "sublimation",
    image: "/images/index/modules/printing/heat_transfer_printing.png",
    title: "Printing Lab",
    text: "Explore modern printing techniques including heat transfer, sublimation (fabric, ceramic, metal), and UV printing to create professional-quality products.",
    cards: [
      {
        heading: "Heat Transfer Printing",
        text: "Heat press setup, transfer application, temperature control",
      },
      {
        heading: "Fabric Sublimation",
        text: "Fabric preparation, ink application, heat setting",
      },
      {
        heading: "Ceramic Sublimation",
        text: "Ceramic coating, design transfer, heat processing",
      },
      {
        heading: "Metal Sublimation",
        text: "Metal preparation, coating application, quality control",
      },
      {
        heading: "UV Printing",
        text: "UV print setup, ink curing, multi-material print",
      },
    ],
    didYouKnow: "UV and sublimation printing enable fast, precise decoration on almost any material.",
  },
  {
    module: "Vinyl Art",
    tab: "Vinyl Art",
    id: "vinyl",
    image: "/images/index/modules/vinyl/vinyl_cutting.png",
    title: "Vinyl Lab",
    text: "Explore precision vinyl cutting, decal designing, sticker making, heat press vinyl, and custom vinyl wrapping to create professional-quality graphics and custom products.",
    cards: [
      {
        heading: "Vinyl Cutting",
        text: "Cut path setup, material handling, weeding technique",
      },
      {
        heading: "Decal Design",
        text: "Vector design, size optimization, application method",
      },
      {
        heading: "Sticker Making",
        text: "Design creation, material selection, cutting precision",
      },
      {
        heading: "Heat Press Vinyl",
        text: "Heat application, pressure control, peeling technique",
      },
      {
        heading: "Custom Vinyl Wrapping",
        text: "Surface preparation, application method, seamless finishing",
      },
    ],
    didYouKnow: "Vinyl cutting and heat press enable precise graphics for branding and design.",
  },
];
