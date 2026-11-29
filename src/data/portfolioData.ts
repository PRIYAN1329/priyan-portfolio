/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'Priyan A', // shown in navbar, footer, hero, about
  pageTitle: 'Priyan A – Mechanical Engineering Student | CAD Designer | CAD Instructor', // browser tab title
  role: 'Mechanical Engineering Student | CAD Designer | CAD Instructor', // footer subtitle
  email: 'apriyanpriyan341@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '919345306154',
  whatsappMessage: 'Hi Priyan, I visited your portfolio and would like to get in touch.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'MECHANICAL ENGINEERING • CAD DESIGN • CAD INSTRUCTION',
  headline: 'PRIYAN A', // big text, use CAPS
  roles: ['CAD DESIGNER & INSTRUCTOR', 'MECHANICAL ENGINEERING STUDENT'] as [string, string],
  tagline: 'I convert engineering ideas into practical 3D CAD models, mechanical prototypes, journal papers, and patent documentation.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.jpg', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of Priyan A',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'CONVERTING ENGINEERING IDEAS INTO PRACTICAL CAD DESIGNS',
  redWords: ['ENGINEERING', 'CAD', 'DESIGNS'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'Mechanical Engineering · CAD Design · CAD Instruction',
  portrait: '/media/profile.webp', // 4:5 portrait photo
  portraitAlt: 'Portrait of Priyan A',
  portraitCaption: 'CAD Designer & Instructor', // small red text under the name on the photo
  paragraphs: [
    'I am a Mechanical Engineering student, CAD designer, and CAD instructor with hands-on experience in mechanical design, 3D modelling, engineering projects, CAD software, and product development, complemented by a Diploma in Advanced Computer Programming.',
    'I build mechanical components, fabrication-oriented prototypes, and embedded engineering systems spanning SolidWorks CAD and CAM simulation, turning, drilling, boring, contour and cylindrical modelling, miniature pot and circular housing designs, surface grinding machines, automated grass cutters, liquid nitrogen battery cooling and monitoring, pneumatic automatic braking, and ESP32-controlled water surface cargo transport.',
    'Alongside engineering project development and journal paper preparation, I work on patent drafting and technical documentation with seven patent application publications: AI and IoT Based Ergonomic Smart Fuel Dispensing and Automated Fuel Type Detecting and Billing System; Biohydrometallurgical System and Method for Recovery of Valuable Metals from Industrial Waste Using Metal-Leaching Microorganisms; Smart Internet Data Bank System and Method for Accumulating, Managing and Redeeming Data Credits for Remote Internet Access; Transformer Hotspot Early Warning System; Smart Interlocking Brick; Development of a Sustainable Composite Manhole Cover Using Waste HDPE, Coconut Shell Powder, Bamboo Fibre, Fine Aggregate and Coarse Aggregate; and Spring-Powered Self-Waving Hand Fan.',
  ],
  technologies: [
    'SolidWorks',
    'CAD',
    '3D Modelling',
    'Mechanical Design',
    'Product Design',
    'CAM',
    'Arduino',
    'ESP32',
    'Electronics',
    'Pneumatic Systems',
    'Mechanical Fabrication',
    'Technical Drawing',
    'Engineering Design',
  ],
  focus: [
    'Mechanical CAD Design and 3D Modelling',
    'Engineering Project Development and Fabrication',
    'Patent Drafting, Design and Technical Documentation',
  ],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/PRIYAN1329' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/priyan-a-87aa563ab/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/instantinnovations.tech/' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'SolidWorks', category: '3D CAD Modelling · CAM Simulation', level: 'Advanced' },
  { name: '3D CAD Modelling', category: 'CAD Design · Turning & Contour Parts', level: 'Advanced' },
  { name: 'Mechanical Component Design', category: 'Product Design · Structural Geometry', level: 'Advanced' },
  { name: 'Technical Drawing', category: 'Engineering Design · CAD Drafting', level: 'Proficient' },
  { name: 'Mechanical Fabrication', category: 'Pneumatic Systems · Machine Builds', level: 'Proficient' },
  { name: 'Arduino & Patent Documentation', category: 'ESP32 · Patent Drafting & Journals', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = [
  'SolidWorks',
  'CAD',
  '3D Modelling',
  'Mechanical Design',
  'Product Design',
  'CAM',
  'Arduino',
  'ESP32',
  'Electronics',
  'Pneumatic Systems',
  'Mechanical Fabrication',
  'Technical Drawing',
  'Engineering Design',
];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  demoVideo?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  images?: string[];
  objectives?: string[];
  features?: string[];
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'cpu-sheet-metal',
    kind: 'software',
    title: 'CPU Design Concept in Sheet Metal',
    subtitle: 'Sheet-Metal Enclosure & Structural CAD Concept',
    category: 'Mechanical Design | Sheet Metal | CAD',
    poster: '/assets/thumbnails/project-1-1.jpg',
    images: [
      '/assets/thumbnails/project-1-1.jpg',
      '/assets/thumbnails/project-1-2.jpg',
      '/assets/thumbnails/project-1-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-1-demo.mp4',
    description:
      'This project focuses on the conceptual mechanical design of a CPU-related enclosure using sheet-metal design principles. The design explores structural component arrangement, enclosure geometry, ventilation cutouts, mechanical form, and manufacturing-oriented design considerations in SolidWorks.',
    objectives: [
      'Transform a conceptual CPU housing into a structured sheet-metal CAD model.',
      'Explore practical flange bends, vent openings, and internal component layout.',
      'Align enclosure geometry with sheet-metal fabrication considerations.',
    ],
    features: [
      'Sheet-metal-oriented design concept',
      'Mechanical enclosure design exploration',
      'CAD modelling and visualization',
      'Component arrangement and structural design',
      'Manufacturing-oriented design considerations',
      'Engineering design development',
    ],
    tags: ['SolidWorks', 'Sheet Metal Design', '3D Modelling', 'Mechanical Design'],
  },
  {
    id: 'liquid-nitrogen-battery',
    kind: 'software',
    title: 'Liquid Nitrogen Cooling-Based Battery Monitoring System',
    subtitle: 'Electronics, Thermal Management & Battery Monitoring',
    category: 'Electronics | Thermal Management | Battery Monitoring',
    poster: '/assets/thumbnails/project-2-1.jpg',
    images: [
      '/assets/thumbnails/project-2-1.jpg',
      '/assets/thumbnails/project-2-2.jpg',
      '/assets/thumbnails/project-2-3.jpg',
    ],
    description:
      'This project explores a battery monitoring and cooling concept incorporating liquid nitrogen-based cooling and electronic monitoring components. The hardware prototype combines an Arduino controller, electronic sensors, an LCD monitoring interface, control circuitry, cooling fan, and lithium battery cells to study temperature monitoring and cooling-based battery management.',
    objectives: [
      'Explore the relationship between battery thermal monitoring and cooling control.',
      'Integrate sensor-based temperature readout with an LCD monitoring interface.',
      'Prototype electronic control circuitry alongside battery cell hardware.',
    ],
    features: [
      'Battery monitoring concept',
      'Cooling system integration',
      'Temperature-related monitoring',
      'Electronic control circuitry',
      'Sensor-based monitoring',
      'Hardware prototyping',
      'LCD-based monitoring interface',
    ],
    tags: [
      'Arduino',
      'Electronic Sensors',
      'Battery Monitoring',
      'Cooling System',
      'Embedded Electronics',
      'LCD Display',
      'Hardware Prototyping',
    ],
  },
  {
    id: 'turning-operation',
    kind: 'software',
    title: 'Turning Operation in Cylindrical Object',
    subtitle: 'Machining-Oriented 3D Cylindrical Component Modelling',
    category: 'Manufacturing | CAD | Machining',
    poster: '/assets/thumbnails/project-3-1.jpg',
    images: [
      '/assets/thumbnails/project-3-1.jpg',
      '/assets/thumbnails/project-3-2.jpg',
      '/assets/thumbnails/project-3-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-3-demo.mp4',
    description:
      'This project demonstrates the mechanical modelling and manufacturing concept of a cylindrical stepped component through a turning operation. It explores cylindrical part geometry, turning-operation principles, chamfer and fillet features, and the relationship between a 3D CAD model and the machining process.',
    objectives: [
      'Model a stepped cylindrical component suited to lathe turning operations.',
      'Connect CAD geometry decisions with practical turning and chamfering steps.',
      'Visualize the machining-oriented part workflow in SolidWorks.',
    ],
    features: [
      'Cylindrical component modelling',
      'Turning-operation concept',
      'Machining-oriented geometry',
      'Manufacturing process visualization',
      'CAD-based mechanical modelling',
    ],
    tags: [
      'SolidWorks',
      'CNC & Machining Concepts',
      'Turning Operations',
      '3D Modelling',
      'Manufacturing Engineering',
    ],
  },
  {
    id: 'miniature-pot',
    kind: 'software',
    title: 'Miniature Pot Design',
    subtitle: '3D Product Modelling & Geometric Profile Design',
    category: 'CAD | Product Design | 3D Modelling',
    poster: '/assets/thumbnails/project-4-1.jpg',
    images: [
      '/assets/thumbnails/project-4-1.jpg',
      '/assets/thumbnails/project-4-2.jpg',
      '/assets/thumbnails/project-4-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-4-demo.mp4',
    description:
      'This project involves the CAD design and modelling of a miniature pot, focusing on developing a compact product form with handle and spout geometry through 3D SolidWorks modelling techniques, proportion refinement, and surface visualization.',
    objectives: [
      'Develop a balanced miniature pot profile with clean proportions.',
      'Combine revolved vessel geometry with handle and spout features.',
      'Present the completed product concept through 3D CAD visualization.',
    ],
    features: [
      '3D product modelling',
      'Geometric design',
      'Shape and proportion development',
      'Product visualization',
      'CAD design',
    ],
    tags: ['SolidWorks', '3D Modelling', 'Product Design', 'Mechanical Design'],
  },
  {
    id: 'dust-removal-staircase',
    kind: 'software',
    title: 'Dust Removable Mat Attached Fabric and Nylon in Staircase',
    subtitle: 'Staircase Material-Integration Product Concept',
    category: 'Innovation | Product Design | Mechanical Concept',
    poster: '/assets/thumbnails/project-5-1.jpg',
    images: [
      '/assets/thumbnails/project-5-1.jpg',
      '/assets/thumbnails/project-5-2.jpg',
      '/assets/thumbnails/project-5-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-5-demo.mp4',
    description:
      'This project explores an innovative dust-removal concept involving fabric and nylon-based material attached to a staircase structure. Modeled in SolidWorks, the concept focuses on creating a practical arrangement intended to assist dust removal from tread surfaces while exploring material selection, mechanical mounting, and practical usability.',
    objectives: [
      'Explore a practical staircase-mounted dust-removal material arrangement.',
      'Evaluate fabric and nylon material integration for staircase tread surfaces.',
      'Visualize the staircase assembly and mat attachment concept in 3D CAD.',
    ],
    features: [
      'Innovative dust-removal concept',
      'Fabric-based material integration',
      'Nylon-based material integration',
      'Staircase-related application',
      'Practical product design exploration',
      'Mechanical arrangement and concept development',
    ],
    tags: [
      'SolidWorks',
      'Mechanical Design',
      'Material Selection',
      'Product Design',
      'Design Thinking',
      'Prototype Development',
    ],
  },
  {
    id: 'automated-grass-cutter',
    kind: 'software',
    title: 'Automated Grass Cutter',
    subtitle: 'Hardware-Based Motorized Grass Cutting Prototype',
    category: 'Robotics | Automation | Embedded Systems',
    poster: '/assets/thumbnails/project-6-1.jpg',
    images: [
      '/assets/thumbnails/project-6-1.jpg',
      '/assets/thumbnails/project-6-2.jpg',
      '/assets/thumbnails/project-6-3.jpg',
    ],
    description:
      'This project focuses on the conceptual development and hardware build of an automated grass-cutting prototype incorporating a wheeled chassis, a 775 DC motor driving the cutting mechanism, Arduino control electronics, relay switching, LCD readout, and a multi-cell battery pack.',
    objectives: [
      'Integrate a motor-driven cutting mechanism onto a wheeled mechanical frame.',
      'Connect Arduino control electronics, relay switching, and battery power.',
      'Explore automated grass-cutting hardware assembly and wiring.',
    ],
    features: [
      'Automated grass-cutting concept',
      'Mechanical system integration',
      'Motor-driven mechanism',
      'Automation-oriented design',
      'Hardware-based project development',
    ],
    tags: [
      'Arduino',
      'DC Motors',
      'Relay Module',
      'Mechanical Design',
      'Automation',
      'Electronics',
    ],
  },
  {
    id: 'smartwatch',
    kind: 'software',
    title: 'Smartwatch CAD Design',
    subtitle: '3D Wearable-Device CAD & Technical Drawing',
    category: 'CAD | Product Design | 3D Modelling',
    poster: '/assets/thumbnails/project-7-1.jpg',
    images: [
      '/assets/thumbnails/project-7-1.jpg',
      '/assets/thumbnails/project-7-2.jpg',
      '/assets/thumbnails/project-7-3.jpg',
    ],
    description:
      'This project involves the mechanical CAD design and engineering drawing of a smartwatch concept, focusing on the outer casing, strap profile, rotary crown, side button arrangement, component dimensions, and compact wearable product appearance.',
    objectives: [
      'Design a compact wearable enclosure with crown, button, and strap interfaces.',
      'Produce both 3D CAD geometry and dimensioned technical drawing views.',
      'Refine outer ergonomics and structural packaging for a smartwatch concept.',
    ],
    features: [
      'Smartwatch concept design',
      '3D CAD modelling',
      'Wearable-device design',
      'Structural modelling',
      'Product visualization',
    ],
    tags: ['SolidWorks', '3D Modelling', 'Product Design', 'Mechanical Design'],
  },
  {
    id: 'surface-grinding-machine',
    kind: 'software',
    title: 'Surface Grinding Machine',
    subtitle: 'Mechanical Frame, Motor & Belt-Drive Fabrication',
    category: 'Manufacturing | Fabrication | Mechanical Engineering',
    poster: '/assets/thumbnails/project-8-1.jpg',
    images: [
      '/assets/thumbnails/project-8-1.jpg',
      '/assets/thumbnails/project-8-2.jpg',
      '/assets/thumbnails/project-8-3.jpg',
    ],
    description:
      'This project explores a surface grinding machine prototype and its mechanical assembly, combining a welded steel support frame, rotary work/grinding plate, spindle shaft, pulley-and-belt transmission, and motor integration to demonstrate surface grinding and precision machining principles.',
    objectives: [
      'Fabricate a rigid steel frame supporting rotary plate and spindle hardware.',
      'Integrate motor drive and pulley-belt power transmission.',
      'Demonstrate core mechanical components of a surface grinding setup.',
    ],
    features: [
      'Surface grinding process',
      'Machine structure exploration',
      'Manufacturing concepts',
      'Mechanical components',
      'Precision machining concepts',
    ],
    tags: [
      'Manufacturing Engineering',
      'Machine Tools',
      'Fabrication',
      'Mechanical Engineering',
    ],
  },
  {
    id: 'cam-simulation',
    kind: 'software',
    title: 'CAM Simulation',
    subtitle: 'Machining Toolpath & Milling Simulation',
    category: 'CAD | CAM | Manufacturing Simulation',
    poster: '/assets/thumbnails/project-9-1.jpg',
    images: [
      '/assets/thumbnails/project-9-1.jpg',
      '/assets/thumbnails/project-9-2.jpg',
      '/assets/thumbnails/project-9-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-9-demo.mp4',
    description:
      'This project demonstrates Computer-Aided Manufacturing simulation in SolidWorks CAM, visualizing pocket and contour milling operations, end-mill toolpath generation, material removal, and digital manufacturing workflow from CAD model to machining simulation.',
    objectives: [
      'Link 3D CAD geometry directly to SolidWorks CAM machining operations.',
      'Generate and simulate rough-milling toolpaths across pockets and profiles.',
      'Verify material removal sequences digitally before physical machining.',
    ],
    features: [
      'CAM simulation',
      'Manufacturing simulation',
      'Toolpath visualization',
      'Machining-oriented modelling',
      'Digital manufacturing workflow',
    ],
    tags: [
      'SolidWorks',
      'SolidWorks CAM',
      'Manufacturing Simulation',
      'Toolpath Development',
      'Mechanical Engineering',
    ],
  },
  {
    id: 'railway-controller',
    kind: 'software',
    title: 'Railway Automated Controller and Checker',
    subtitle: 'Railway Bogie Assembly & Automation Concept',
    category: 'Automation | Mechanical Engineering | Innovation',
    poster: '/assets/thumbnails/project-10-1.jpg',
    images: [
      '/assets/thumbnails/project-10-1.jpg',
      '/assets/thumbnails/project-10-2.jpg',
      '/assets/thumbnails/project-10-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-10-demo.mp4',
    description:
      'This project explores a railway-related automated controller and checking concept modeled alongside a locomotive bogie assembly in SolidWorks, investigating integrated control and checking mechanisms for railway monitoring and mechanical system integration.',
    objectives: [
      'Explore an automated controller and checking concept for railway systems.',
      'Model and visualize the locomotive bogie and enclosure assembly in SolidWorks.',
      'Demonstrate conceptual integration of mechanical and control elements.',
    ],
    features: [
      'Railway-related automation concept',
      'Controller and checking concept',
      'Engineering problem-solving',
      'System integration',
      'Automation-oriented design',
    ],
    tags: [
      'SolidWorks',
      'Automation',
      'Mechanical Engineering',
      'Embedded Systems',
      'Hardware Prototyping',
    ],
  },
  {
    id: 'gas-conversion-concept',
    kind: 'software',
    title: 'Napkin Flammable Gas Convert to Natural Water',
    subtitle: 'Conceptual Resource-Conversion Engineering Model',
    category: 'Innovation | Environmental Concept | Engineering',
    poster: '/assets/thumbnails/project-11-1.jpg',
    images: [
      '/assets/thumbnails/project-11-1.jpg',
      '/assets/thumbnails/project-11-2.jpg',
      '/assets/thumbnails/project-11-3.jpg',
    ],
    description:
      'This project explores an innovative engineering concept involving the conversion or treatment of a flammable gas-related process into a water-related output, illustrated through a multi-stage chamber and piping CAD layout. It reflects experimental concept exploration focused on environmental and resource-oriented problem-solving.',
    objectives: [
      'Explore an environmental concept linking waste-gas treatment and water output.',
      'Visualize multi-stage chamber and inline piping routing in CAD.',
      'Document the experimental concept faithfully for prototype exploration.',
    ],
    features: [
      'Innovative engineering concept',
      'Resource conversion exploration',
      'Environmental-oriented design',
      'Prototype development',
      'Engineering problem-solving',
    ],
    tags: [
      'Mechanical Engineering',
      'Prototype Development',
      'Engineering Design',
      'Experimental Concept Development',
    ],
  },
  {
    id: 'underwater-body',
    kind: 'software',
    title: 'Underwater Body Design',
    subtitle: '3D CAD Hull & Structural Body Modelling',
    category: 'CAD | Mechanical Design | Product Design',
    poster: '/assets/thumbnails/project-12-1.jpg',
    images: [
      '/assets/thumbnails/project-12-1.jpg',
      '/assets/thumbnails/project-12-2.jpg',
      '/assets/thumbnails/project-12-3.jpg',
    ],
    demoVideo: '/assets/thumbnails/project-12-demo.mp4',
    description:
      'This project focuses on the 3D SolidWorks CAD modelling of an underwater body structure, exploring faceted hull geometry, ducted channel openings, structural form, and surface visualization for an underwater mechanical vehicle concept.',
    objectives: [
      'Develop a 3D underwater body geometry with side and central duct channels.',
      'Explore structural form, symmetry, and surface transitions in SolidWorks.',
      'Visualize and demonstrate the underwater body design via CAD renders and demo.',
    ],
    features: [
      'Underwater body concept',
      '3D CAD modelling',
      'Structural design exploration',
      'Geometry development',
      'Product visualization',
      'Mechanical design',
    ],
    tags: ['SolidWorks', '3D Modelling', 'Mechanical Design', 'CAD Visualization'],
  },
];

/* ───────────── 8. SERVICES & PRICING ───────────── */
export const SERVICES_PRICING = [
  {
    id: 'service-1',
    title: 'Patent Drafting and Design',
    priceLabel: 'Invention & Technical Drawings',
    price: 'Application Prep',
    featured: true,
  },
  {
    id: 'service-2',
    title: 'Project Making',
    priceLabel: 'CAD, Prototypes & Electronics',
    price: 'Concept to Docs',
    featured: false,
  },
  {
    id: 'service-3',
    title: 'Journal Paper Making',
    priceLabel: 'Research Writing & Structuring',
    price: 'Technical Docs',
    featured: false,
  },
  {
    id: 'service-4',
    title: '3D CAD Modelling & Technical Drawing',
    priceLabel: 'Mechanical & Product Design',
    price: 'SolidWorks',
    featured: false,
  },
  {
    id: 'service-5',
    title: 'CAD Instruction & CAM Simulation',
    priceLabel: 'Training & Tool-Path Planning',
    price: 'SolidWorks CAM',
    featured: false,
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 16, suffix: '+', label: 'Engineering Projects' },
  { id: 'stat-2', value: 7, suffix: '', label: 'Patent Application Publications' },
  { id: 'stat-3', value: 10, suffix: '+', label: 'Engineering Technologies & Tools' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me/${SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
