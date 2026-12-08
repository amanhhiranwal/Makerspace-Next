/**
 * Innovation Modules catalogue: shown on the home and Arena pages, as tabs on desktop
 * (components/sections/innovation-modules/InnovationModules.jsx) and as radio
 * buttons on mobile (InnovationModulesMobile.jsx).
 *
 * Each card opens the module modal; `title`, `image`, `tools` and `outcomes` fill it
 * (tools/outcomes are comma-separated, as the modal script expects).
 * `tabId`, `mobileId` and `imagesId` are DOM ids used by the page scripts and CSS.
 */
export const innovationModules = [
  {
    name: "Clay Art",
    tabId: "buildlab",
    mobileId: "clay-art",
    imagesId: "clay-images",
    cards: [
      {
        title: "Modeling",
        alt: "Modeling",
        image: "/images/index/modules/clay/modeling.png",
        tools: "Sculpting Knives, Rolling Pins, Texture Stamps, Wire Cutters, Modeling Boards",
        outcomes:
          "Fine motor skill precision, Enhanced spatial thinking abilities, Creative problem solving skills, Improved hand-eye coordination",
        heading: "Modelling",
        points: ["Hand Sculpting", "Clay Wedging", "Form Shaping"],
      },
      {
        title: "Pottery labs in schools",
        alt: "Pottery labs in schools",
        image: "/images/index/modules/clay/pottery.png",
        tools: "Potter's Wheel, Clay Ribs, Wire Tools, Sponges, Trimming Tools, Kiln Access",
        outcomes:
          "Traditional crafting technique mastery, Patience and focus training, Artistic expression skill development, Functional art piece creation",
        heading: "Pottery",
        points: ["Wheel Throwing", "Clay Trimming", "Glaze Techniques"],
      },
      {
        title: "Sculpting",
        alt: "Sculpting",
        image: "/images/index/modules/clay/sculpting.png",
        tools: "Sculpting Tools: Clay Wedges, Detail Brushes, Carving Knives, Smoothing Ribs, Work Boards",
        outcomes:
          "Three-dimensional thinking skill development, Creative visualization ability enhancement, Artistic confidence level building, Significant manual dexterity improvement",
        heading: "Sculpting",
        points: ["3D Form Making", "Tool Handling", "Surface Texturing"],
      },
      {
        title: "Surface",
        alt: "Surface",
        image: "/images/index/modules/clay/surface.png",
        tools:
          "Painting Brushes, Glazing Tools, Stamping Materials, Texture Rollers, Design Stencils, Color Palettes",
        outcomes:
          "Color theory principle exploration, Pattern recognition skill development, Artistic design thinking enhancement, Personalized art expression creation",
        heading: "Surface Decoration",
        points: ["Pattern Design", "Brush Techniques", "Color Layering"],
      },
      {
        title: "Glazing",
        alt: "Glazing",
        image: "/images/index/modules/clay/glazing.png",
        tools:
          "Glaze Brushes, Kiln Tools, Safety Equipment, Firing Cones, Glaze Materials, Temperature Gauges",
        outcomes:
          "Chemical transformation process understanding, Safety protocol adherence learning, Precise timing skill mastery, Durable art piece creation",
        heading: "Glazing & Firing",
        points: ["Glaze Application", "Kiln Operation", "Temperature Control"],
      },
    ],
  },
  {
    name: "Building Blocks",
    tabId: "media1",
    mobileId: "building-blocks",
    imagesId: "building-blocks-images",
    cards: [
      {
        title: "Lego",
        alt: "Lego",
        image: "/images/index/modules/building/lego.png",
        tools: "LEGO Kits, Building Plates, Technic Pieces, Motor Sets, Sensor Kits, Design Mats",
        outcomes:
          "Engineering design thinking development, Systematic problem solving skills, Logical reasoning ability enhancement, Mechanical understanding foundation creation",
        heading: "LEGO Engineering",
        points: ["Structural Build", "Gear Mechanisms", "System Planning"],
      },
      {
        title: "Structural",
        alt: "Structural",
        image: "/images/index/modules/building/structural.png",
        tools:
          "Block Sets, Measuring Tools, Blueprint Paper, Design Software, Construction Mats, Balance Scales",
        outcomes:
          "Architectural design principle understanding, Structural stability concept development, Mathematical measurement skill building, Engineering problem solution creation",
        heading: "Structural Design",
        points: ["Structural Build", "Gear Mechanisms", "System Planning"],
      },
      {
        title: "Modeling",
        alt: "Modeling",
        image: "/images/index/modules/building/modeling.png",
        tools: "Model Blocks, Scale Rulers, Drawing Paper, Planning Boards, Reference Books, Camera Tools",
        outcomes:
          "Architectural design concept exploration, Spatial planning ability development, Scale understanding skill building, Miniature world replica creation",
        heading: "Architecture Modeling",
        points: ["Scale Modeling", "Space Planning", "Material Selection"],
      },
      {
        title: "Mechanical Joints",
        alt: "Mechanical",
        image: "/images/index/modules/building/mechanical.png",
        tools: "Connector Pieces, Gear Sets, Axle Rods, Joint Pieces, Assembly Tools, Motion Elements",
        outcomes:
          "Mechanical engineering principle understanding, Cause-effect reasoning skill development, Systems thinking ability building, Functional moving mechanism creation",
        heading: "Mechanical Joints",
        points: ["Linkage Systems", "Motion Transfer", "Assembly Methods"],
      },
      {
        title: "Kinetic",
        alt: "Kinetic",
        image: "/images/index/modules/building/kinetic.png",
        tools:
          "Movement Pieces, Motor Components, Track Systems, Power Sources, Control Panels, Testing Platforms",
        outcomes:
          "Motion and movement mastery, Physics understanding fundamental development, Engineering design skill building, Dynamic interactive system creation",
        heading: "Kinetic Structures",
        points: ["Movement Control", "Power Transmission", "Dynamic Balance"],
      },
    ],
  },
  {
    name: "Stop Motion Animation",
    tabId: "visual1",
    mobileId: "stop-motion-animation",
    imagesId: "stop-motion-animation-images",
    cards: [
      {
        title: "Claymation",
        alt: "Claymation",
        image: "/images/index/modules/motion/claymation.png",
        tools:
          "Storytelling and narrative development, Patience and persistence building, Digital media literacy enhancement, Original animated content creation",
        outcomes:
          "Motion and movement mastery, Physics understanding fundamental development, Engineering design skill building, Dynamic interactive system creation",
        heading: "Claymation",
        points: ["Frame Sequencing", "Character Rigging", "Scene Lighting"],
      },
      {
        title: "Papercut",
        alt: "Papercut",
        image: "/images/index/modules/motion/papercut.png",
        tools: "Craft Paper, Cutting Tools, Light Tables, Cameras, Backgrounds, Animation Apps",
        outcomes:
          "Frame-by-frame animation technique exploration, Artistic cutting skill development, Sequential thinking ability building, Unique visual story creation",
        heading: "Paper Cut Animation",
        points: ["Layer Animation", "Cutting Precision", "Frame Timing"],
      },
      {
        title: "Pixilation",
        alt: "Pixilation",
        image: "/images/index/modules/motion/pixilation.png",
        tools: "Digital Cameras, Tripod Stands, Lighting Equipment, Editing Software, Props, Backgrounds",
        outcomes:
          "Human motion capture mastery, Digital filmmaking skill development, Collaborative project ability building, Innovative video content creation",
        heading: "Pixelation",
        points: ["Motion Capture", "Human Movement", "Frame Blending"],
      },
      {
        title: "Object Animation",
        alt: "Object",
        image: "/images/index/modules/motion/object.png",
        tools:
          "Various Objects, Camera Equipment, Animation Software, Lighting Tools, Backdrops, Editing Platforms",
        outcomes:
          "Inanimate objects brought alive, Creative problem solving development, Technical media skill building, Engaging visual narrative creation",
        heading: "Object Animation",
        points: ["Object Rigging", "Stop Motion", "Scene Composition"],
      },
      {
        title: "Motion",
        alt: "Motion",
        image: "/images/index/modules/motion/motion.png",
        tools:
          "Motion Sensors, Computer Software, Recording Equipment, Calibration Tools, Analysis Programs, Display Screens",
        outcomes:
          "Advanced animation technology understanding, Digital production skill development, Technical problem solving building, Professional animation project creation",
        heading: "Motion Capture",
        points: ["Data Recording", "Movement Analysis", "Digital Mapping"],
      },
    ],
  },
  {
    name: "Papier Mache",
    tabId: "digital1",
    mobileId: "papier-mache",
    imagesId: "papier-mache-images",
    cards: [
      {
        title: "Traditional",
        alt: "Traditional",
        image: "/images/index/modules/papier/traditional.png",
        tools: "Newspaper, Flour Paste, Water Bowls, Brushes, Balloons, Paint Supplies",
        outcomes:
          "Traditional craft technique learning, Patience and precision development, Sustainable art practice building, Three-dimensional art form creation",
        heading: "Traditional Papier",
        points: ["Paper Layering", "Paste Mixing", "Mold Making"],
      },
      {
        title: "Layering",
        alt: "Layering",
        image: "/images/index/modules/papier/layering.png",
        tools:
          "Paper Strips, Adhesive Paste, Smoothing Tools, Drying Racks, Measuring Rulers, Pattern Templates",
        outcomes:
          "Systematic building process mastery, Structural thinking skill development, Methodical work habit building, Strong lightweight structure creation",
        heading: "Layering Techniques",
        points: ["Strip Application", "Smooth Finishing", "Drying Methods"],
      },
      {
        title: "Sculptural",
        alt: "Sculptural",
        image: "/images/index/modules/papier/sculptural.png",
        tools: "Paper Pulp, Shaping Tools, Wire Frames, Sculpting Knives, Texture Tools, Finishing Brushes",
        outcomes:
          "Advanced sculpting technique development, Artistic expression ability building, Three-dimensional design skill enhancement, Complex art sculpture creation",
        heading: "Sculptural Papier",
        points: ["Pulp Sculpting", "Wire Armatures", "Detail Carving"],
      },
      {
        title: "Mask Making",
        alt: "Mache",
        image: "/images/index/modules/papier/mache.png",
        tools: "Face Forms, Paper Materials, Cutting Tools, Paint Sets, Elastic Bands, Decorative Elements",
        outcomes:
          "Cultural art tradition exploration, Character design skill development, Theatrical expression ability building, Wearable art piece creation",
        heading: "Mask Making",
        points: ["Face Molding", "Character Design", "Paint Finishing"],
      },
      {
        title: "Functional",
        alt: "Functional",
        image: "/images/index/modules/papier/functional.png",
        tools:
          "Paper Materials, Strengthening Agents, Design Templates, Finishing Tools, Protective Coatings, Assembly Hardware",
        outcomes:
          "Useful artistic object creation, Design thinking principle development, Practical problem solving building, Art functionality integration",
        heading: "Functional Art",
        points: ["Structural Design", "Utility Creation", "Reinforcement"],
      },
    ],
  },
  {
    name: "Origami",
    tabId: "digital2",
    mobileId: "origami",
    imagesId: "origami-images",
    cards: [
      {
        title: "Traditional",
        alt: "Traditional",
        image: "/images/index/modules/origami/traditional.png",
        tools: "Origami Paper, Instruction Books, Bone Folders, Cutting Mats, Design Guides, Display Boards",
        outcomes:
          "Geometric understanding skill development, Instruction following ability building, Concentration and focus enhancement, Beautiful paper sculpture creation",
        heading: "Traditional Origami",
        points: ["Precision Folding", "Pattern Following", "Crease Sharpening"],
      },
      {
        title: "Modular",
        alt: "Modular",
        image: "/images/index/modules/origami/modular.png",
        tools:
          "Colored Papers, Assembly Guides, Pattern Templates, Connecting Tools, Design Software, Storage Boxes",
        outcomes:
          "Complex system building understanding, Mathematical pattern recognition development, Collaborative assembly skill building, Intricate geometric structure creation",
        heading: "Modular Origami",
        points: ["Unit Assembly", "Complex Joining", "Geometric Build"],
      },
      {
        title: "Tessellations",
        alt: "Tessellations",
        image: "/images/index/modules/origami/tessellations.png",
        tools:
          "Graph Paper, Folding Tools, Pattern Rulers, Design Software, Template Materials, Reference Books",
        outcomes:
          "Mathematical pattern creation exploration, Spatial reasoning ability development, Systematic design thinking building, Repeating geometric pattern creation",
        heading: "Tessellations",
        points: ["Pattern Repetition", "Grid Planning", "Symmetry Control"],
      },
      {
        title: "Kirigami",
        alt: "Kirigami",
        image: "/images/index/modules/origami/kirigami.png",
        tools: "Sharp Scissors, Craft Knives, Cutting Mats, Folding Tools, Pattern Guides, Safety Equipment",
        outcomes:
          "Cutting and folding combination, Precise manual skill development, Three-dimensional design thinking building, Pop-up paper artwork creation",
        heading: "Kirigami",
        points: ["Cut Planning", "Pop-up Design", "Fold Integration"],
      },
      {
        title: "Engineering",
        alt: "Engineering",
        image: "/images/index/modules/origami/engineering.png",
        tools:
          "Engineering Paper, Measurement Tools, CAD Software, Folding Machines, Testing Equipment, Design Templates",
        outcomes:
          "Mathematics applied to art, Engineering design principle development, Innovative problem solving building, Functional folded mechanism creation",
        heading: "Origami Engineering",
        points: ["Math Application", "Mechanical Folds", "Functional Design"],
      },
    ],
  },
  {
    name: "Audio-Video-Radio",
    tabId: "digital3",
    mobileId: "audio-video-radio",
    imagesId: "audio-video-images",
    cards: [
      {
        title: "Podcasting",
        alt: "Podcasting",
        image: "/images/index/modules/av/podcasting.png",
        tools:
          "Recording Microphones, Audio Interface, Editing Software, Headphones, Pop Filters, Recording Booth",
        outcomes:
          "Public speaking confidence development, Content creation skill building, Storytelling and narrative enhancement, Digital media literacy creation",
        heading: "Podcasting",
        points: ["Audio Recording", "Script Writing", "Voice Modulation"],
      },
      {
        title: "Sound",
        alt: "Sound",
        image: "/images/index/modules/av/sound.png",
        tools:
          "Audio Software, Mixing Console, Studio Monitors, Sound Libraries, Recording Equipment, Effect Processors",
        outcomes:
          "Digital audio production mastery, Technical editing skill development, Creative sound design building, Professional audio content creation",
        heading: "Sound Editing",
        points: ["Audio Mixing", "Effect Processing", "Sound Layering"],
      },
      {
        title: "Video editing",
        alt: "Video",
        image: "/images/index/modules/av/video.png",
        tools: "Video Cameras, Editing Software, Lighting Kits, Tripods, Microphones, Green Screens",
        outcomes:
          "Visual storytelling ability development, Technical production skill building, Collaborative project management enhancement, Professional video content creation",
        heading: "Video Production",
        points: ["Camera Operation", "Scene Planning", "Video Editing"],
      },
      {
        title: "Video recording live",
        alt: "Live",
        image: "/images/index/modules/av/live.png",
        tools:
          "Broadcasting Equipment, Streaming Software, Control Panels, Camera Systems, Audio Mixers, Transmission Tools",
        outcomes:
          "Real-time media production mastery, Live performance confidence development, Technical operation skill building, Professional broadcast content creation",
        heading: "Live Broadcasting",
        points: ["Live Streaming", "Real-time Mixing", "Audience Engagement"],
      },
      {
        title: "Foley",
        alt: "Foley",
        image: "/images/index/modules/av/foley.png",
        tools:
          "Sound Props, Recording Equipment, Editing Software, Microphone Arrays, Sound Booth, Effect Libraries",
        outcomes:
          "Creative sound creation development, Attention to detail building, Audio storytelling skill enhancement, Immersive sound experience creation",
        heading: "Foley Art",
        points: ["Sound Creation", "Audio Sync", "Effect Matching"],
      },
    ],
  },
  {
    name: "AR/VR",
    tabId: "digital4",
    mobileId: "vr",
    imagesId: "vr-images",
    cards: [
      {
        title: "Augmented",
        alt: "Augmented",
        image: "/images/index/modules/vr/augmented.png",
        tools: "AR Tablets,Development Software,3D Cameras,Motion Sensors,Programming Tools,Display Screens",
        outcomes:
          "Future technology skill development,Digital programming ability building,Spatial computing understanding enhancement,Interactive digital experience creation",
        heading: "AR App Development",
        points: ["AR Programming", "3D Object Tracking", "User Interface"],
      },
      {
        title: "Virtual",
        alt: "Virtual",
        image: "/images/index/modules/vr/virtual.png",
        tools:
          "VR Headsets,Motion Controllers,Simulation Software,Computer Systems,Development Tools,Safety Equipment",
        outcomes:
          "Immersive digital environment exploration,3D design thinking development,Advanced technology literacy building,Virtual world experience creation",
        heading: "VR Simulation Build",
        points: ["VR Development", "Immersive Design", "User Experience"],
      },
      {
        title: "Immersive",
        alt: "Immersive",
        image: "/images/index/modules/vr/immersive.png",
        tools: "3D Software,Rendering Systems,Design Tools,VR Equipment,Modeling Software,Display Technology",
        outcomes:
          "Three-dimensional design creation mastery,Advanced digital skill development,Immersive experience design building,Virtual architectural space creation",
        heading: "3D Environment Design",
        points: ["Environment Build", "Spatial Audio", "Navigation Design"],
      },
      {
        title: "Haptic System Setup",
        alt: "Feedback",
        image: "/images/index/modules/vr/feedback.png",
        tools:
          "Haptic Gloves,Force Controllers,Tactile Devices,Programming Software,Sensor Systems,Computer Interface",
        outcomes:
          "Touch-based interaction technology understanding,Multisensory design thinking development,Advanced interface skill building,Touch-responsive digital system creation",
        heading: "Haptic System Setup",
        points: ["Touch Programming", "Force Feedback", "Sensor Integration"],
      },
      {
        title: "Mixed Reality Design",
        alt: "Mixed",
        image: "/images/index/modules/vr/mixed.png",
        tools:
          "MR Headsets,Spatial Mapping,Design Software,Motion Tracking,Computer Systems,Development Platforms",
        outcomes:
          "Physical and digital combination,Hybrid reality skill development,Advanced design thinking building,Blended interactive experience creation",
        heading: "Mixed Reality Design",
        points: ["Reality Blending", "Spatial Mapping", "Interaction Design"],
      },
    ],
  },
  {
    name: "Print & Packaging",
    tabId: "digital5",
    mobileId: "print-packaging",
    imagesId: "print-packaging-images",
    cards: [
      {
        title: "Design",
        alt: "Design",
        image: "/images/index/modules/print/design.png",
        tools:
          "Design Software,Color Printers,Graphics Tablets,Style Guides,Font Libraries,Template Collections",
        outcomes:
          "Visual communication skill development,Design thinking principle building,Digital creativity tool enhancement,Professional marketing material creation",
        heading: "Graphic Design for Print",
        points: ["Layout Design", "Typography", "Color Management"],
      },
      {
        title: "Packaging",
        alt: "Packaging",
        image: "/images/index/modules/print/packaging.png",
        tools:
          "Cardboard Materials,Cutting Tools,Design Templates,Assembly Tools,Measuring Equipment,Prototype Software",
        outcomes:
          "Product design thinking development,Practical engineering skill building,Problem-solving creativity ability enhancement,Functional packaging solution creation",
        heading: "Packaging Prototyping",
        points: ["Box Construction", "Material Testing", "Structural Design"],
      },
      {
        title: "Printing",
        alt: "Printing",
        image: "/images/index/modules/print/printing.png",
        tools:
          "Printing Presses,Digital Printers,Color Systems,Paper Stocks,Finishing Tools,Quality Equipment",
        outcomes:
          "Professional printing process understanding,Technical production skill development,Quality control ability building,High-quality printed material creation",
        heading: "Offset & Digital Printing",
        points: ["Print Setup", "Quality Control", "File Preparation"],
      },
      {
        title: "Eco-Friendly Packaging",
        alt: "Eco",
        image: "/images/index/modules/print/eco.png",
        tools:
          "Sustainable Materials,Bio-degradable Supplies,Recycling Tools,Green Chemistry,Testing Equipment,Design Software",
        outcomes:
          "Environmental responsibility awareness development,Sustainable design thinking building,Material science understanding enhancement,Eco-conscious packaging solution creation",
        heading: "Eco-Friendly Packaging",
        points: ["Sustainable Design", "Material Research", "Green Chemistry"],
      },
      {
        title: "Branding",
        alt: "Branding",
        image: "/images/index/modules/print/branding.png",
        tools:
          "Design Software,Label Printers,Brand Templates,Color Systems,Typography Tools,Application Equipment",
        outcomes:
          "Brand identity skill development,Marketing communication ability building,Visual design principle enhancement,Professional branding system creation",
        heading: "Branding & Labeling",
        points: ["Brand Creation", "Label Design", "Application Methods"],
      },
    ],
  },
  {
    name: "Digital Fabrication - Laser",
    tabId: "digital6",
    mobileId: "digital-fabrication",
    imagesId: "digital-fabrication-images",
    cards: [
      {
        title: "Laser Engraving",
        alt: "Laser Engraving",
        image: "/images/index/modules/laser/laser-engraving.png",
        tools:
          "Laser Engravers, Design Software, Material Clamps, Safety Goggles, Ventilation Systems, Computer Interface",
        outcomes:
          "Precision manufacturing skill development, Digital design to reality, Advanced material science understanding, Professional fabrication technique mastery",
        heading: "Laser Engraving",
        points: ["Precision Engraving", "Vector File Prep", "Material Setting"],
      },
      {
        title: "Laser Cutting",
        alt: "Laser Cutting",
        image: "/images/index/modules/laser/laser-cutting.png",
        tools:
          "Laser Cutters, Material Sheets, Cutting Beds, Exhaust Systems, Measuring Tools, Safety Equipment",
        outcomes:
          "Accurate cutting technique mastery, Complex geometry creation skills, Manufacturing process understanding enhancement, Industrial tool operation confidence",
        heading: "Laser Cutting",
        points: ["Cut Path Planning", "Material Handling", "Edge Finishing"],
      },
      {
        title: "3D Layering",
        alt: "3D Layering",
        image: "/images/index/modules/laser/3d-layering.png",
        tools:
          "Layer Software, Material Sheets, Alignment Tools, Assembly Jigs, Adhesive Systems, Design Templates",
        outcomes:
          "Three-dimensional assembly skill building, Complex structure creation abilities, Engineering design thinking development, Systematic construction process mastery",
        heading: "3D Layering",
        points: ["Layer Assembly", "Alignment Control", "Adhesive Methods"],
      },
      {
        title: "Vector Designing",
        alt: "Vector Designing",
        image: "/images/index/modules/laser/vector-designing.png",
        tools:
          "Vector Software, Design Tablets, Color Systems, Template Libraries, Output Devices, Style Guides",
        outcomes:
          "Digital illustration skill development, Mathematical precision in design, Scalable graphic creation abilities, Professional design software mastery",
        heading: "Vector Designing",
        points: ["Vector Creation", "Path Optimization", "Scale Management"],
      },
      {
        title: "Acrylic Wood Engraving",
        alt: "Acrylic Wood Engraving",
        image: "/images/index/modules/laser/acrylic-wood-engraving.png",
        tools:
          "Engraving Machines, Material Samples, Bit Sets, Dust Collection, Finishing Tools, Quality Gauges",
        outcomes:
          "Material-specific technique understanding, Surface finishing skill development, Artistic detailing ability enhancement, Multi-material project creation skills",
        heading: "Acrylic & Wood Engraving",
        points: ["Material Selection", "Depth Control", "Surface Finishing"],
      },
    ],
  },
  {
    name: "3D Printing",
    tabId: "digital7",
    mobileId: "d-printing",
    imagesId: "d-printing-images",
    cards: [
      {
        title: "FDM",
        alt: "FDM",
        image: "/images/index/modules/3dprinting/fdm.png",
        tools:
          "FDM Printers, Filament Materials, Build Platforms, Extruder Tools, Cleaning Kits, Software Systems",
        outcomes:
          "Additive manufacturing process understanding, Layer-by-layer construction skill building, Material property knowledge development, 3D design realization abilities",
        heading: "Fused Deposition Modeling (FDM)",
        points: ["Model Slicing", "Filament Handling", "Print Calibration"],
      },
      {
        title: "SLA",
        alt: "SLA",
        image: "/images/index/modules/3dprinting/sla.png",
        tools: "SLA Printers, Liquid Resins, UV Systems, Cleaning Stations, Curing Equipment, Safety Gear",
        outcomes:
          "High-resolution printing technique mastery, Chemical process understanding development, Precision manufacturing skill building, Advanced material handling abilities",
        heading: "Stereolithography (SLA)",
        points: ["Resin Printing", "UV Curing", "Post-Processing"],
      },
      {
        title: "SLS",
        alt: "SLS",
        image: "/images/index/modules/3dprinting/sls.png",
        tools:
          "SLS Systems, Powder Materials, Laser Units, Cooling Systems, Post-processing Tools, Analysis Equipment",
        outcomes:
          "Industrial manufacturing process understanding, Powder-based technology skill development, Advanced engineering concept mastery, Professional fabrication technique learning",
        heading: "Selective Laser Sintering (SLS)",
        points: ["Powder Handling", "Laser Sintering", "Part Extraction"],
      },
      {
        title: "Resin",
        alt: "Resin",
        image: "/images/index/modules/3dprinting/resin.png",
        tools:
          "Resin Printers, Photopolymer Resins, UV Lights, Wash Stations, Curing Chambers, Protective Equipment",
        outcomes:
          "Detail-oriented printing skill development, Chemical safety protocol understanding, High-precision manufacturing ability building, Advanced material science exploration",
        heading: "Resin Printing",
        points: ["Resin Preparation", "Layer Curing", "Safety Protocol"],
      },
      {
        title: "Bioprinting",
        alt: "Bioprinting",
        image: "/images/index/modules/3dprinting/bioprinting.png",
        tools:
          "Bioprinters, Bio-inks, Cell Cultures, Sterile Environment, Temperature Control, Analysis Tools",
        outcomes:
          "Cutting-edge biotechnology exposure achievement, Life science application understanding, Future medical technology exploration, Interdisciplinary science skill development",
        heading: "Bioprinting",
        points: ["Bio-ink Handling", "Cell Culturing", "Sterile Technique"],
      },
    ],
  },
  {
    name: "Resin Art",
    tabId: "digital8",
    mobileId: "resin-art",
    imagesId: "resin-art-images",
    cards: [
      {
        title: "Epoxy Casting",
        alt: "Epoxy Casting",
        image: "/images/index/modules/resin/epoxy_casting.png",
        tools: "Mixing Cups, Resin Materials, Hardener Agents, Silicone Molds, Heat Guns, Safety Equipment",
        outcomes:
          "Chemical mixing process understanding, Mold-making technique skill development, Material transformation knowledge building, Artistic casting ability enhancement",
        heading: "Epoxy Resin Casting",
        points: ["Mixing Ratios", "Mold Preparation", "Bubble Removal"],
      },
      {
        title: "Resin Jewelry",
        alt: "Resin Jewelry",
        image: "/images/index/modules/resin/resin_jewelry.png",
        tools:
          "Jewelry Molds, Colored Resins, Embedding Materials, Polishing Tools, Finishing Supplies, Design Templates",
        outcomes:
          "Fine detail crafting skills, Color theory application abilities, Wearable art creation techniques, Small-scale precision manufacturing mastery",
        heading: "Resin Jewelry Making",
        points: ["Small Scale Cast", "Color Mixing", "Polish Finishing"],
      },
      {
        title: "3D Resin Sculpting",
        alt: "3D Resin Sculpting",
        image: "/images/index/modules/resin/3d_resin_sculpting.png",
        tools:
          "Sculpting Tools, Resin Putties, Shaping Implements, Texture Tools, Curing Lamps, Finishing Materials",
        outcomes:
          "Three-dimensional artistic skill development, Material manipulation technique mastery, Sculptural form creation abilities, Advanced artistic expression enhancement",
        heading: "3D Resin Sculpting",
        points: ["Putty Sculpting", "Detail Adding", "Curing Process"],
      },
      {
        title: "Resin Molding",
        alt: "Resin Molding",
        image: "/images/index/modules/resin/resin_molding.png",
        tools:
          "Mold Materials, Release Agents, Casting Resins, Pressure Systems, Demolding Tools, Quality Equipment",
        outcomes:
          "Manufacturing process understanding development, Reproduction technique skill building, Quality control ability enhancement, Industrial molding concept mastery",
        heading: "Resin Molding",
        points: ["Mold Creation", "Release Techniques", "Quality Control"],
      },
      {
        title: "Resin Painting",
        alt: "Resin Painting",
        image: "/images/index/modules/resin/resin_painting.png",
        tools: "Resin Paints, Mixing Tools, Application Brushes, Pouring Cups, Heat Tools, Protective Gear",
        outcomes:
          "Fluid art technique mastery, Color flow understanding development, Abstract artistic expression skills, Contemporary art method exploration",
        heading: "Resin Painting",
        points: ["Flow Control", "Color Blending", "Heat Application"],
      },
    ],
  },
  {
    name: "Wood Work",
    tabId: "digital9",
    mobileId: "wood-work",
    imagesId: "wood-work-images",
    cards: [
      {
        title: "Carpentry",
        alt: "Carpentry",
        image: "/images/index/modules/wood/carpentry.png",
        tools: "Hand Saws, Measuring Tools, Chisels, Hammers, Drill Sets, Safety Equipment",
        outcomes:
          "Traditional craftsmanship skill development, Structural building technique mastery, Problem-solving through construction abilities, Functional furniture creation skills",
        heading: "Carpentry",
        points: ["Joint Making", "Measuring Skills", "Tool Safety"],
      },
      {
        title: "Wood Turning",
        alt: "Wood Turning",
        image: "/images/index/modules/wood/wood_turning.png",
        tools:
          "Turning Lathes, Turning Tools, Wood Blanks, Safety Guards, Sharpening Systems, Finishing Materials",
        outcomes:
          "Rotational forming technique mastery, Symmetrical design creation skills, Hand-eye coordination development enhancement, Traditional turning art appreciation",
        heading: "Wood Turning",
        points: ["Lathe Operation", "Cutting Techniques", "Shaping Control"],
      },
      {
        title: "Joinery Cabinet",
        alt: "Joinery Cabinet",
        image: "/images/index/modules/wood/joinery_cabinet.png",
        tools: "Joinery Tools, Clamps, Router Systems, Measuring Devices, Assembly Jigs, Finishing Supplies",
        outcomes:
          "Precision joint creation skills, Cabinet construction technique mastery, Furniture assembly ability development, Professional woodworking standard understanding",
        heading: "Joinery & Cabinet Making",
        points: ["Precise Joints", "Assembly Methods", "Hardware Install"],
      },
      {
        title: "Wood Carving",
        alt: "Wood Carving",
        image: "/images/index/modules/wood/wood_carving.png",
        tools: "Carving Knives, Gouges, Wood Blocks, Sharpening Stones, Finishing Tools, Design Templates",
        outcomes:
          "Artistic wood manipulation skills, Detail-oriented crafting ability development, Cultural carving tradition exploration, Three-dimensional artistic expression enhancement",
        heading: "Wood Carving",
        points: ["Carving Techniques", "Knife Control", "Detail Work"],
      },
      {
        title: "CNC Woodworking",
        alt: "CNC Woodworking",
        image: "/images/index/modules/wood/cnc_woodworking.png",
        tools:
          "CNC Machines, Router Bits, Design Software, Material Clamps, Dust Collection, Computer Controls",
        outcomes:
          "Computer-controlled manufacturing skill development, Digital design to creation, Precision automation technique understanding, Advanced woodworking technology mastery",
        heading: "CNC Woodworking",
        points: ["CNC Programming", "Tool Path Setup", "Machine Operation"],
      },
    ],
  },
  {
    name: "Metal Work",
    tabId: "media2",
    mobileId: "metal-work",
    imagesId: "metal-work-images",
    cards: [
      {
        title: "Welding",
        alt: "Welding",
        image: "/images/index/modules/metal/welding.png",
        tools: "Welding Machines, Protective Gear, Electrodes, Gas Torches, Safety Equipment, Metal Stocks",
        outcomes:
          "Metal joining technique mastery, Industrial safety protocol understanding, Structural fabrication skill development, Advanced manufacturing process learning",
        heading: "Welding",
        points: ["Arc Welding", "Joint Preparation", "Safety Protocol"],
      },
      {
        title: "Blacksmithing",
        alt: "Blacksmithing",
        image: "/images/index/modules/metal/blacksmithing.png",
        tools: "Forges, Anvils, Hammers, Tongs, Quenching Tanks, Safety Equipment",
        outcomes:
          "Traditional metalworking craft mastery, Heat treatment understanding development, Hand forging technique skills, Historical craft appreciation enhancement",
        heading: "Blacksmithing",
        points: ["Forge Operation", "Hammer Techniques", "Heat Treatment"],
      },
      {
        title: "Sheet Metal",
        alt: "Sheet Metal",
        image: "/images/index/modules/metal/sheet_metal.png",
        tools:
          "Metal Sheets, Cutting Tools, Bending Brakes, Forming Dies, Measuring Equipment, Assembly Tools",
        outcomes:
          "Sheet forming technique mastery, Industrial fabrication skill development, Geometric construction ability building, Manufacturing process understanding enhancement",
        heading: "Sheet Metal Fabrication",
        points: ["Sheet Forming", "Bend Calculation", "Assembly Methods"],
      },
      {
        title: "Jewelry Making",
        alt: "Jewelry Making",
        image: "/images/index/modules/metal/jewelry_making.png",
        tools:
          "Jewelry Tools, Precious Metals, Soldering Equipment, Polishing Systems, Stone Setting, Design Software",
        outcomes:
          "Fine metalworking skill development, Artistic jewelry design abilities, Precision crafting technique mastery, Luxury craft understanding enhancement",
        heading: "Jewelry Making",
        points: ["Metal Forming", "Soldering Skills", "Stone Setting"],
      },
      {
        title: "CNC Metal",
        alt: "CNC Metal",
        image: "/images/index/modules/metal/cnc_metal.png",
        tools:
          "CNC Systems, Cutting Tools, Metal Materials, Coolant Systems, Programming Software, Quality Equipment",
        outcomes:
          "Automated metal processing skills, Computer-controlled manufacturing understanding, Precision cutting technique mastery, Industrial technology operation abilities",
        heading: "CNC Metal Cutting",
        points: ["CNC Programming", "Tool Selection", "Precision Control"],
      },
    ],
  },
  {
    name: "Reverse Engineering",
    tabId: "media3",
    mobileId: "reverse-engineering",
    imagesId: "reverse-engineering-images",
    cards: [
      {
        title: "3D Scanning",
        alt: "3D Scanning",
        image: "/images/index/modules/design/3d_scanning.png",
        tools:
          "3D Scanners, Calibration Tools, Computer Systems, Analysis Software, Reference Objects, Documentation Systems",
        outcomes:
          "Digital capture technique mastery, Three-dimensional measurement skill development, Technology documentation ability building, Reverse design process understanding",
        heading: "3D Scanning",
        points: ["Scan Operation", "Data Processing", "Mesh Repair"],
      },
      {
        title: "Product Disassembly",
        alt: "Product Disassembly",
        image: "/images/index/modules/design/product_disassembly.png",
        tools:
          "Disassembly Tools, Documentation Systems, Organization Trays, Measuring Equipment, Photography Tools, Analysis Software",
        outcomes:
          "Systematic analysis skill development, Product understanding technique mastery, Component relationship comprehension abilities, Engineering curiosity enhancement achievement",
        heading: "Product Disassembly",
        points: ["Safe Disassembly", "Component Analysis", "Documentation"],
      },
      {
        title: "Functional Prototyping",
        alt: "Functional Prototyping",
        image: "/images/index/modules/design/functional_prototyping.png",
        tools:
          "Prototyping Materials, Assembly Tools, Testing Equipment, Design Software, Manufacturing Tools, Analysis Systems",
        outcomes:
          "Prototype development skill building, Functional testing ability enhancement, Design iteration technique mastery, Product development process understanding",
        heading: "Functional Prototyping",
        points: ["Prototype Build", "Function Testing", "Iteration Process"],
      },
      {
        title: "CAD Modeling",
        alt: "CAD Modeling",
        image: "/images/index/modules/design/cad_modeling.png",
        tools:
          "CAD Software, Computer Systems, Input Devices, Reference Materials, Output Systems, Design Libraries",
        outcomes:
          "Digital modeling skill mastery, Engineering drawing ability development, Three-dimensional visualization technique building, Professional design software understanding",
        heading: "CAD Modeling",
        points: ["3D Modeling", "Parameter Control", "Drawing Creation"],
      },
      {
        title: "Industrial Replication",
        alt: "Industrial Replication",
        image: "/images/index/modules/design/industrial_replication.png",
        tools:
          "Manufacturing Tools, Quality Equipment, Material Systems, Testing Devices, Documentation Tools, Analysis Software",
        outcomes:
          "Manufacturing process understanding development, Quality control skill building, Industrial standards comprehension abilities, Production technique mastery achievement",
        heading: "Industrial Replication",
        points: ["Reverse Design", "Material Analysis", "Manufacturing"],
      },
    ],
  },
  {
    name: "Aero Modelling",
    tabId: "media4",
    mobileId: "aero-modelling",
    imagesId: "aero-modelling-images",
    cards: [
      {
        title: "Gliders Paper Planes",
        alt: "Gliders Paper Planes",
        image: "/images/index/modules/aviation/gliders_paper_planes.png",
        tools:
          "Paper Materials, Cutting Tools, Folding Guides, Testing Space, Measuring Tools, Design Templates",
        outcomes:
          "Aerodynamic principle understanding development, Flight mechanics exploration skills, Paper engineering technique mastery, Physics concept practical application",
        heading: "Gliders & Paper Planes",
        points: ["Aerodynamic Design", "Balance Control", "Flight Testing"],
      },
      {
        title: "RC Aircraft",
        alt: "RC Aircraft",
        image: "/images/index/modules/aviation/rc_aircraft.png",
        tools:
          "RC Kits, Remote Controllers, Battery Systems, Assembly Tools, Flight Simulators, Repair Equipment",
        outcomes:
          "Remote control operation skills, Aircraft assembly technique mastery, Electronic system understanding development, Aviation technology exploration abilities",
        heading: "RC Aircraft",
        points: ["RC Assembly", "Flight Control", "Radio Operation"],
      },
      {
        title: "Drone Technology",
        alt: "Drone Technology",
        image: "/images/index/modules/aviation/drone_technology.png",
        tools:
          "Drone Kits, Flight Controllers, Camera Systems, Programming Tools, Safety Equipment, Testing Areas",
        outcomes:
          "Modern aviation technology understanding, Autonomous flight system skills, Programming control ability development, Future transportation concept exploration",
        heading: "Drone Technology",
        points: ["Drone Assembly", "Flight Programming", "Safety Operation"],
      },
      {
        title: "Wind Tunnel Testing",
        alt: "Wind Tunnel Testing",
        image: "/images/index/modules/aviation/wind_tunnel_testing.png",
        tools:
          "Wind Tunnels, Measurement Tools, Model Aircraft, Data Systems, Analysis Software, Testing Protocols",
        outcomes:
          "Scientific testing method mastery, Aerodynamic analysis skill development, Data collection ability building, Engineering experimentation technique understanding",
        heading: "Wind Tunnel Testing",
        points: ["Test Setup", "Data Collection", "Result Analysis"],
      },
      {
        title: "Flight Simulation",
        alt: "Flight Simulation",
        image: "/images/index/modules/aviation/flight_simulation.png",
        tools:
          "Simulation Software, Flight Controllers, Computer Systems, Display Screens, Audio Systems, Reference Materials",
        outcomes:
          "Virtual flight experience skills, Aviation principle understanding development, Simulator operation technique mastery, Pilot training concept exploration",
        heading: "Flight Simulation",
        points: ["Simulator Setup", "Flight Planning", "Performance Analysis"],
      },
    ],
  },
  {
    name: "Mechatronics",
    tabId: "media5",
    mobileId: "mechatronics",
    imagesId: "mechatronics-images",
    cards: [
      {
        title: "Robotics Lab for Schools",
        alt: "Robotics Lab for Schools",
        image: "/images/index/modules/robotics/robotics.png",
        tools:
          "Robot Kits, Programming Tools, Sensor Arrays, Motor Controllers, Assembly Tools, Testing Platforms",
        outcomes:
          "Robotic system design skills, Programming logic ability development, Mechanical assembly technique mastery, Future technology understanding enhancement",
        heading: "Robotics",
        points: ["Robot Assembly", "Programming Logic", "Sensor Integration"],
      },
      {
        title: "Automation Systems",
        alt: "Automation Systems",
        image: "/images/index/modules/robotics/automation_systems.png",
        tools:
          "Control Systems, Programmable Logic, Interface Devices, Monitoring Tools, Configuration Software, Testing Equipment",
        outcomes:
          "Industrial automation understanding development, System integration skill building, Process control ability enhancement, Manufacturing technology concept mastery",
        heading: "Automation Systems",
        points: ["System Design", "Control Programming", "Process Optimization"],
      },
      {
        title: "Sensors Actuators",
        alt: "Sensors Actuators",
        image: "/images/index/modules/robotics/sensors_actuators.png",
        tools:
          "Sensor Modules, Actuator Systems, Interface Boards, Programming Tools, Testing Equipment, Documentation Systems",
        outcomes:
          "Input-output system understanding development, Electronic component integration skills, Control system design abilities, Mechatronic principle mastery achievement",
        heading: "Sensors & Actuators",
        points: ["Circuit Building", "Signal Processing", "Component Testing"],
      },
      {
        title: "IoT Mechatronics Lab",
        alt: "IoT Mechatronics",
        image: "/images/index/modules/robotics/iot_mechatronics.png",
        tools:
          "IoT Modules, Network Equipment, Cloud Platforms, Programming Tools, Monitoring Systems, Data Analytics",
        outcomes:
          "Internet connectivity skill development, Smart device creation abilities, Network programming technique mastery, Connected system understanding enhancement",
        heading: "IoT in Mechatronics",
        points: ["Network Setup", "Data Transmission", "Remote Control"],
      },
      {
        title: "AI Mechatronics Lab",
        alt: "AI Mechatronics",
        image: "/images/index/modules/robotics/ai_mechatronics.png",
        tools:
          "AI Processors, Machine Learning, Neural Networks, Training Data, Programming Frameworks, Testing Platforms",
        outcomes:
          "Artificial intelligence understanding development, Machine learning skill building, Intelligent system design abilities, Future technology exploration enhancement",
        heading: "AI in Mechatronics",
        points: ["AI Programming", "Machine Learning", "Pattern Recognition"],
      },
    ],
  },
  {
    name: "Sublimation Printing",
    tabId: "media6",
    mobileId: "sublimation-printing",
    imagesId: "sublimation-printing-images",
    cards: [
      {
        title: "Heat Transfer Printing",
        alt: "Heat Transfer Printing",
        image: "/images/index/modules/printing/heat_transfer_printing.png",
        tools:
          "Heat Presses, Transfer Papers, Temperature Controls, Pressure Gauges, Design Software, Material Samples",
        outcomes:
          "Heat transfer technique mastery, Design to product skills, Manufacturing process understanding development, Professional printing ability building",
        heading: "Heat Transfer Printing",
        points: ["Heat Press Setup", "Transfer Application", "Temperature Control"],
      },
      {
        title: "Fabric Sublimation",
        alt: "Fabric Sublimation",
        image: "/images/index/modules/printing/fabric_sublimation.png",
        tools:
          "Sublimation Printers, Fabric Materials, Sublimation Inks, Heat Presses, Color Systems, Testing Materials",
        outcomes:
          "Textile printing skill development, Color science understanding enhancement, Fabric technology exploration abilities, Custom apparel creation techniques",
        heading: "Fabric Sublimation",
        points: ["Fabric Preparation", "Ink Application", "Heat Setting"],
      },
      {
        title: "Ceramic Sublimation",
        alt: "Ceramic Sublimation",
        image: "/images/index/modules/printing/ceramic_sublimation.png",
        tools:
          "Ceramic Blanks, Sublimation Transfers, Heat Systems, Coating Materials, Design Tools, Quality Equipment",
        outcomes:
          "Ceramic decoration technique mastery, Material science understanding development, Artistic application skill building, Custom ceramic creation abilities",
        heading: "Ceramic Sublimation",
        points: ["Ceramic Coating", "Design Transfer", "Heat Processing"],
      },
      {
        title: "Metal Sublimation",
        alt: "Metal Sublimation",
        image: "/images/index/modules/printing/metal_sublimation.png",
        tools:
          "Metal Blanks, Coating Systems, Transfer Materials, Heat Equipment, Design Software, Finishing Tools",
        outcomes:
          "Metal printing technique understanding, Industrial decoration skill development, Material coating process mastery, Professional finishing ability building",
        heading: "Metal Sublimation",
        points: ["Metal Preparation", "Coating Application", "Quality Control"],
      },
      {
        title: "UV Printing",
        alt: "UV Printing",
        image: "/images/index/modules/printing/uv_printing.png",
        tools: "UV Printers, UV Inks, Curing Systems, Substrate Materials, Design Software, Quality Controls",
        outcomes:
          "Advanced printing technology mastery, Instant curing process understanding, Multi-material printing skill development, Modern manufacturing technique exploration",
        heading: "UV Printing",
        points: ["UV Print Setup", "Ink Curing", "Multi-material Print"],
      },
    ],
  },
  {
    name: "Vinyl Art",
    tabId: "digital10",
    mobileId: "vinyl-art",
    imagesId: "vinyl-art-images",
    cards: [
      {
        title: "Vinyl Cutting",
        alt: "Vinyl Cutting",
        image: "/images/index/modules/vinyl/vinyl_cutting.png",
        tools: "Vinyl Cutters, Vinyl Sheets, Cutting Mats, Weeding Tools, Transfer Tape, Design Software",
        outcomes:
          "Precision cutting skill development, Design transfer technique mastery, Material handling ability building, Custom graphics creation skills",
        heading: "Vinyl Cutting",
        points: ["Cut Path Setup", "Material Handling", "Weeding Technique"],
      },
      {
        title: "Decal Design",
        alt: "Decal Design",
        image: "/images/index/modules/vinyl/decal_design.png",
        tools:
          "Design Software, Color Systems, Template Libraries, Printing Equipment, Cutting Tools, Application Materials",
        outcomes:
          "Graphic design skill enhancement, Brand identity creation abilities, Visual communication technique mastery, Marketing material development skills",
        heading: "Decal Design",
        points: ["Vector Design", "Size Optimization", "Application Method"],
      },
      {
        title: "Sticker Making",
        alt: "Sticker Making",
        image: "/images/index/modules/vinyl/sticker_making.png",
        tools:
          "Sticker Materials, Cutting Systems, Printing Equipment, Laminating Tools, Design Software, Application Tools",
        outcomes:
          "Small-scale manufacturing skills, Product design ability development, Quality control technique mastery, Commercial production understanding enhancement",
        heading: "Sticker Making",
        points: ["Design Creation", "Material Selection", "Cutting Precision"],
      },
      {
        title: "Heat Press Vinyl",
        alt: "Heat Press Vinyl",
        image: "/images/index/modules/vinyl/heat_press_vinyl.png",
        tools:
          "Heat Presses, Heat Transfer, Temperature Controls, Pressure Systems, Weeding Tools, Application Materials",
        outcomes:
          "Heat application technique mastery, Apparel customization skill development, Manufacturing process understanding building, Professional finishing ability enhancement",
        heading: "Heat Press Vinyl",
        points: ["Heat Application", "Pressure Control", "Peeling Technique"],
      },
      {
        title: "Custom Vinyl Wrapping",
        alt: "Custom Vinyl Wrapping",
        image: "/images/index/modules/vinyl/custom_vinyl_wrapping.png",
        tools: "Wrap Materials, Application Tools, Heat Guns, Squeegees, Cutting Tools, Surface Preparation",
        outcomes:
          "Large-scale application skill development, Surface preparation technique mastery, Professional installation ability building, Commercial wrapping process understanding",
        heading: "Custom Vinyl Wrapping",
        points: ["Surface Preparation", "Application Method", "Seamless Finishing"],
      },
    ],
  },
];
