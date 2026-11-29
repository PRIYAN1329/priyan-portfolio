export interface PatentPublication {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  status: 'Published Patent Application';
  jurisdiction: string;
  image: string;
  applicationNumber: string;
  filingDate: string;
  publicationDate: string;
  journalReference: string;
  pagesAndClaims: string;
  ipcClassification: string;
  technicalDomain: string;
  overview: string;
  problemStatement: string;
  designConcept: string;
  workingPrinciple: string[];
  innovationDetails: string[];
  engineeringConcepts: string[];
  applications: string[];
}

export const PATENTS: PatentPublication[] = [
  {
    id: 1,
    slug: 'patent-01-smart-fuel-dispensing',
    title:
      'AI and IoT Based Ergonomic Smart Fuel Dispensing and Automated Fuel Type Detecting and Billing System',
    shortTitle: 'AI & IoT Smart Fuel Dispensing System',
    category: 'AI, IoT & Mechatronics',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-01-fuel-dispensing.jpeg',
    applicationNumber: '202641130766 A',
    filingDate: '02/11/2026',
    publicationDate: '06/11/2026',
    journalReference: 'Patent Office Journal No. 45/2026',
    pagesAndClaims: '11 Pages · 10 Claims',
    ipcClassification: 'B67D 7/08, G06Q 20/14, G06Q 30/04, B67D 7/04, B67D 7/06',
    technicalDomain: 'AI-Assisted Fuel Identification, IoT Dispensing & Automated Billing',
    overview:
      'An integrated smart fuel dispenser housing that combines camera-based vehicle optical character recognition (OCR), fuel-type database lookup, solenoid-actuated IoT nozzle control, flow measurement, and cashless digital billing within an ergonomic operator enclosure.',
    problemStatement:
      'Conventional fuelling points rely on manual fuel selection and manual billing, creating risks of wrong-fuel dispensing, transaction delays, human billing errors, and limited real-time operational visibility.',
    designConcept:
      'The system links an ergonomic dispenser enclosure with AI vehicle verification and an IoT interlock before allowing fuel flow, pairing physical confirmation controls with automated volume-based digital settlement.',
    workingPrinciple: [
      'When a vehicle arrives at the bay, the integrated camera module captures the vehicle number plate.',
      'An embedded controller executes an AI-based optical character recognition algorithm to identify the vehicle and query its permitted fuel type from the fuel-type database.',
      'The controller compares the operator-selected nozzle fuel type against the vehicle’s registered fuel type before authorizing dispensing.',
      'A push button and buzzer provide dual-confirmation safety; if a mismatch is detected, the controller locks the solenoid-operated IoT nozzle path and triggers a warning.',
      'Once verified, fuel flows through the enabled nozzle path while one or more flow sensors measure the exact dispensed quantity.',
      'Upon completion, the digital payment and billing module processes a cashless transaction, issues a digital receipt, and relays transaction records to a local or cloud-based operator dashboard.',
    ],
    innovationDetails: [
      'Automated cross-verification between vehicle registration data and nozzle fuel type prior to solenoid actuation.',
      'Dual-confirmation safety interlock combining physical push-button confirmation, buzzer alert, and automated nozzle-path lockout on mismatch.',
      'Unified ergonomic dispenser housing integrating OCR imaging, embedded control, flow sensing, and cashless receipt generation.',
      'Real-time transaction and operational telemetry relayed to local or cloud operator dashboards.',
    ],
    engineeringConcepts: [
      'AI Optical Character Recognition (OCR)',
      'IoT Solenoid Nozzle Control',
      'Embedded Controller & Fuel-Type Database',
      'Flow Sensor Metering',
      'Ergonomic Dispenser Housing Design',
      'Digital Cashless Billing & Telemetry',
    ],
    applications: [
      'Retail fuel stations',
      'Commercial fleet depots',
      'Industrial fuelling points',
    ],
  },
  {
    id: 2,
    slug: 'patent-02-biohydrometallurgical-metal-recovery',
    title:
      'Biohydrometallurgical System and Method for Recovery of Valuable Metals from Industrial Waste Using Metal-Leaching Microorganisms',
    shortTitle: 'Biohydrometallurgical Metal Recovery System',
    category: 'Sustainable Process Engineering',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-02-biohydrometallurgy.jpeg',
    applicationNumber: '202641133393 A',
    filingDate: '06/11/2026',
    publicationDate: '13/11/2026',
    journalReference: 'Patent Office Journal No. 46/2026',
    pagesAndClaims: '21 Pages · 10 Claims',
    ipcClassification: 'C22B 3/18, C22B 7/00, B09B 3/00, C22B 23/00, C22B 3/02',
    technicalDomain: 'Biohydrometallurgy, Bioleaching & Industrial Waste Metal Recovery',
    overview:
      'A modular biohydrometallurgical processing system and method designed to extract and recover valuable metals from metal-bearing industrial waste streams using biological oxidation by metal-leaching microorganisms.',
    problemStatement:
      'Metal-bearing industrial wastes often represent both an environmental disposal burden and a loss of recoverable valuable metals when conventional energy-intensive smelting or harsh chemical extraction is impractical.',
    designConcept:
      'The architecture couples mechanical waste preprocessing with a controlled biological leaching reactor and downstream separation/purification stages under closed process monitoring.',
    workingPrinciple: [
      'Metal-bearing industrial waste is gathered in the Industrial Waste Collection Unit.',
      'The Waste Preprocessing Unit performs mechanical size reduction including crushing and grinding to increase reactive surface area.',
      'Preprocessed waste enters the Bioleaching Reactor, supported by a Microbial Culture Module supplying metal-leaching microorganisms such as Acidithiobacillus ferrooxidans and Acidithiobacillus thiooxidans.',
      'Under conditions regulated by the Environmental Control Unit, the microorganisms biologically oxidize metal-containing compounds and convert valuable metals into soluble forms.',
      'The pregnant leach liquor passes sequentially through the Filtration Unit, Metal Separation Unit, Purification Unit, and Metal Recovery Unit.',
      'A Process Monitoring and Control System supervises reactor and separation stages across the recovery cycle.',
    ],
    innovationDetails: [
      'End-to-end staged architecture linking mechanical preprocessing (crushing and grinding) directly to microbial bioleaching and downstream recovery.',
      'Targeted use of Acidithiobacillus ferrooxidans and Acidithiobacillus thiooxidans under regulated environmental reactor conditions.',
      'Integrated filtration, metal separation, purification, and recovery modules managed by a dedicated process monitoring and control system.',
    ],
    engineeringConcepts: [
      'Biohydrometallurgy & Microbial Bioleaching',
      'Mechanical Size Reduction (Crushing & Grinding)',
      'Bioreactor Environmental Control',
      'Solid-Liquid Filtration & Metal Separation',
      'Hydrometallurgical Purification & Recovery',
      'Process Monitoring & Control',
    ],
    applications: [
      'Industrial metal-bearing waste valorization',
      'Sustainable secondary metal recovery facilities',
      'Circular resource management and waste remediation',
    ],
  },
  {
    id: 3,
    slug: 'patent-03-smart-interlocking-brick',
    title: 'Smart Interlocking Brick',
    shortTitle: 'Smart Interlocking Brick',
    category: 'Materials & Construction Engineering',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-03-interlocking-brick..jpeg',
    applicationNumber: '202641130483 A',
    filingDate: '02/11/2026',
    publicationDate: '06/11/2026',
    journalReference: 'Patent Office Journal No. 45/2026',
    pagesAndClaims: '27 Pages · 10 Claims',
    ipcClassification: 'B09B 3/35, B09B 3/30, C04B 22/04, B07B 1/28, B03C 1/005, B03C 1/02',
    technicalDomain: 'Magnetically Identifiable Bricks & Machining Waste Reuse',
    overview:
      'A magnetically identifiable interlocking construction brick incorporating a controlled fraction of magnetically responsive material recovered from lathe machining waste, paired with a wireless magnetic scanning system for post-installation identification.',
    problemStatement:
      'Lathe machining operations generate metallic waste streams, while conventional masonry units lack a non-destructive built-in mechanism for post-installation detection, localization, or material traceability.',
    designConcept:
      'By separating a magnetically responsive fraction from lathe machining waste and embedding it into the brick-forming mixture, the finished interlocking brick becomes a functional structural unit that emits a detectable magnetic signature.',
    workingPrinciple: [
      'Metallic machining waste generated during lathe operations is collected and processed through separation and treatment steps to isolate a selected magnetically responsive fraction.',
      'The recovered magnetically responsive material is prepared and blended in a controlled proportion into a binder or brick-forming composition.',
      'The mixture is moulded and processed so at least a portion of the resulting brick body contains the embedded magnetically responsive fraction.',
      'After manufacture or installation, a wireless magnetic scanning system comprising a magnetic sensing unit and processing controller scans the structure.',
      'The sensor detects the brick’s magnetic response, and the processing controller determines the presence or location of the brick and optionally compares it against stored magnetic response data for identification.',
    ],
    innovationDetails: [
      'Functional reuse of lathe machining waste as an embedded magnetic identification medium inside construction bricks.',
      'Controlled dosing and moulding of the magnetically responsive fraction to preserve structural brick utility alongside detectability.',
      'Non-destructive wireless magnetic scanning and response-matching workflow for verifying brick presence, location, or identity after installation.',
    ],
    engineeringConcepts: [
      'Lathe Machining Waste Recovery & Magnetic Separation',
      'Masonry Composite Formulation & Moulding',
      'Interlocking Construction Brick Design',
      'Magnetic Sensing & Signal Processing',
      'Non-Destructive Post-Installation Detection',
    ],
    applications: [
      'Traceable modular masonry construction',
      'Industrial waste-to-construction material recycling',
      'Non-destructive structural inspection and verification',
    ],
  },
  {
    id: 4,
    slug: 'patent-04-composite-manhole-cover',
    title:
      'Development of a Sustainable Composite Manhole Cover Using Waste HDPE, Coconut Shell Powder, Bamboo Fibre, Fine Aggregate and Coarse Aggregate',
    shortTitle: 'Sustainable Composite Manhole Cover',
    category: 'Composite Materials & Fabrication',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-04-composite-manhole.jpeg',
    applicationNumber: '202641130763 A',
    filingDate: '02/11/2026',
    publicationDate: '06/11/2026',
    journalReference: 'Patent Office Journal No. 45/2026',
    pagesAndClaims: '11 Pages · 10 Claims',
    ipcClassification: 'E02D 29/14, C04B 18/24, C04B 18/26, E02D 29/12, C04B 28/02',
    technicalDomain: 'Polymer-Natural Fibre Composites & Infrastructure Fabrication',
    overview:
      'A method and material formulation for fabricating a lightweight, corrosion-resistant composite manhole cover using recycled waste HDPE, coconut shell powder, bamboo fibre, cement, fine aggregate, and coarse aggregate as a sustainable partial alternative to cast iron, ductile iron, and plain cement covers.',
    problemStatement:
      'Conventional cast iron, ductile iron, and cement-based manhole covers suffer from high weight, corrosion or brittle cracking, theft susceptibility (for metal covers), and high resource/environmental footprint.',
    designConcept:
      'Combines recycled thermoplastic waste HDPE with lignocellulosic reinforcements (coconut shell powder and bamboo fibre) in a 70:20:10 weight ratio alongside cementitious mineral aggregates, validated across structured curing and mechanical test regimes.',
    workingPrinciple: [
      'Raw waste HDPE, coconut shells, and bamboo are collected, cleaned, dried, and reduced in size by shredding HDPE, grinding coconut shells into powder, and cutting bamboo fibre.',
      'Constituent materials undergo physical characterization including moisture content, particle size analysis, specific gravity, density, melt flow index, bulk density, water absorption, and cement property checks.',
      'A mix design is formulated at a 70:20:10 weight ratio of waste HDPE to coconut shell powder to bamboo fibre, combined with cement, fine aggregate, coarse aggregate, and water.',
      'Components are dry-mixed and wet-mixed, placed into a manhole cover mould, compacted via a vibration table or manual tamping, and water-cured for 7, 14, and 28 days.',
      'Cured covers undergo trimming, surface finishing, drilling of lifting holes, and final inspection.',
      'Performance is evaluated through load-carrying, flexural strength, impact resistance, water absorption, durability, surface wear, density, and chemical resistance tests to select the optimum mix proportion.',
    ],
    innovationDetails: [
      'Defined 70:20:10 weight-ratio composite formulation pairing waste HDPE with natural coconut shell powder and bamboo fibre reinforcement.',
      'Integration of polymer-fibre matrix with cement, fine aggregate, and coarse aggregate for structural infrastructure loading.',
      'Comprehensive multi-stage mechanical, physical, and durability testing methodology comparing trial mixes against control mixes over 7, 14, and 28-day curing intervals.',
    ],
    engineeringConcepts: [
      'Waste HDPE Polymer Recycling',
      'Natural Fibre & Bio-Filler Reinforcement',
      'Composite Mix Design & Material Characterization',
      'Moulding, Vibration Compaction & Curing',
      'Flexural, Impact & Load-Carrying Testing',
      'Corrosion & Chemical Resistance Evaluation',
    ],
    applications: [
      'Urban drainage and utility inspection covers',
      'Lightweight corrosion-resistant municipal infrastructure',
      'Sustainable plastic and agro-waste valorization',
    ],
  },
  {
    id: 5,
    slug: 'patent-05-transformer-hotspot-warning',
    title: 'Transformer Hotspot Early Warning System',
    shortTitle: 'Transformer Hotspot Early Warning System',
    category: 'Thermal Monitoring & Safety',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-05-transformer-monitoring.jpeg',
    applicationNumber: '202641130451 A',
    filingDate: '02/11/2026',
    publicationDate: '06/11/2026',
    journalReference: 'Patent Office Journal No. 45/2026',
    pagesAndClaims: '23 Pages · 10 Claims',
    ipcClassification: 'G01J 5/00, G08B 21/18, H01F 27/40, G01J 5/02, G08C 17/02',
    technicalDomain: 'Non-Invasive Infrared Thermal Monitoring & Predictive Maintenance',
    overview:
      'A non-invasive external thermal monitoring and early-warning system for electrical distribution transformers that uses a clamp-mounted collar ring with multiple infrared sensors and wireless telemetry to detect developing hotspots prior to failure.',
    problemStatement:
      'Localized thermal hotspots in distribution transformers accelerate insulation degradation and cause unexpected outages, while invasive internal sensors require structural modification of existing transformer enclosures.',
    designConcept:
      'An external collar ring secured via a mounting clamp positions multiple non-contact infrared thermal sensors around the transformer exterior, feeding continuous multi-point surface profiles to a predictive alert controller.',
    workingPrinciple: [
      'A collar ring fitted with multiple infrared thermal sensors is mounted externally around the distribution transformer body using a mounting clamp without altering transformer structure.',
      'The infrared sensors continuously measure surface temperatures across multiple locations on the transformer casing.',
      'A main control unit processes incoming thermal readings, presents live operating data on a local display/interface, and analyzes temperature trends for abnormal variations.',
      'By tracking localized thermal gradients, the control unit predicts hotspot formation before critical failure occurs.',
      'When any measured temperature exceeds a predetermined safe threshold, the system triggers immediate warning notifications.',
      'A wireless communication antenna transmits thermal monitoring data and alerts to remote maintenance personnel for timely corrective action.',
    ],
    innovationDetails: [
      'Completely non-invasive external collar-ring and clamp mounting architecture requiring zero structural modification to active transformers.',
      'Multi-location infrared surface temperature profiling for early hotspot trend prediction rather than single-point reactive tripping.',
      'Combined local real-time display and wireless remote alert transmission for predictive grid maintenance.',
    ],
    engineeringConcepts: [
      'Non-Invasive Infrared Thermometry',
      'Mechanical Collar-Ring & Clamp Mounting',
      'Embedded Thermal Signal Analysis',
      'Threshold & Predictive Hotspot Detection',
      'Wireless Remote Telemetry & Alerting',
    ],
    applications: [
      'Electrical power distribution networks',
      'Substation and utility transformer condition monitoring',
      'Predictive maintenance and outage prevention',
    ],
  },
  {
    id: 6,
    slug: 'patent-06-smart-internet-data-bank',
    title:
      'Smart Internet Data Bank System and Method for Accumulating, Managing and Redeeming Data Credits for Remote Internet Access',
    shortTitle: 'Smart Internet Data Bank System',
    category: 'Smart Systems & Connectivity',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-06-data-bank.jpeg',
    applicationNumber: '202641133394 A',
    filingDate: '06/11/2026',
    publicationDate: '13/11/2026',
    journalReference: 'Patent Office Journal No. 46/2026',
    pagesAndClaims: '22 Pages · 7 Claims',
    ipcClassification: 'G06Q 30/02, G06Q 30/00, G06Q 20/38, H04L 29/06, H04L 12/24',
    technicalDomain: 'Data Credit Banking, Embedded Controllers & Remote Network Access',
    overview:
      'A hardware-and-software Smart Internet Data Bank architecture that converts eligible network usage or authorized data allocations into managed data credits stored in a local/cloud Data Wallet for later authenticated redemption during remote internet access.',
    problemStatement:
      'Users operating remotely often exhaust primary mobile-data allowances despite having prior unused or eligible home/network capacity, while conventional devices lack a secure mechanism to bank and redeem data entitlements across network endpoints.',
    designConcept:
      'Rather than physically storing internet packets, the system quantifies eligible usage into cryptographically authenticated data credits tracked on an embedded Data Bank unit and synchronized with participating network services.',
    workingPrinciple: [
      'The Home Internet Interface and Wireless Data Monitoring Unit track eligible network usage or receive an authorized data allocation.',
      'The Data Credit Generation Module and Data Bank Controller convert the eligible quantity into a managed data-credit balance.',
      'The balance is stored securely inside a local and/or cloud Data Wallet managed by the Data Wallet Management Module and Security/Authentication Module, while physical hardware (e.g., Raspberry Pi-class controller with SSD/microSD, Wi-Fi/Ethernet, and five data-level indicators) reflects status locally.',
      'When a user’s primary mobile-data allowance is exhausted in a remote location, the user authenticates via the User Application and requests redemption of a specified credit quantity through the Data Redemption Module.',
      'An authorized network interface communicates the redemption transaction to a participating network service (or Cloud Data Bank Service) to recognize and grant the corresponding internet access entitlement.',
    ],
    innovationDetails: [
      'Abstracts connectivity capacity into redeemable data credits instead of caching or storing raw internet packets.',
      'Dedicated embedded Data Bank appliance architecture (Raspberry Pi-class controller, SSD/microSD storage, Wi-Fi/Ethernet, display, five data-level indicators, and optional cellular link).',
      'Dual local/cloud Data Wallet synchronization with authentication and operator-integrated entitlement verification.',
    ],
    engineeringConcepts: [
      'Embedded Controller Hardware (Raspberry Pi-Class)',
      'Wireless Data Usage Monitoring',
      'Data Credit Accounting & Wallet Management',
      'Security & User Authentication',
      'Wi-Fi, Ethernet & Cellular Network Integration',
    ],
    applications: [
      'Remote and field internet connectivity',
      'Operator-integrated data credit management',
      'Portable connectivity backup for travellers and rural access',
    ],
  },
  {
    id: 7,
    slug: 'patent-07-spring-powered-hand-fan',
    title: 'Spring-Powered Self-Waving Hand Fan',
    shortTitle: 'Spring-Powered Self-Waving Hand Fan',
    category: 'Mechanical Mechanisms & Product Design',
    status: 'Published Patent Application',
    jurisdiction: 'India (IPO)',
    image: '/assets/patents/patent-07-hand-fan.jpeg',
    applicationNumber: '202641130455 A',
    filingDate: '02/11/2026',
    publicationDate: '06/11/2026',
    journalReference: 'Patent Office Journal No. 45/2026',
    pagesAndClaims: '25 Pages · 10 Claims',
    ipcClassification: 'F04D 25/10, F03G 5/02, F03G 7/08, F03G 5/06, F03D 9/00',
    technicalDomain: 'Mechanical Energy Storage, Clutch-Gear Transmission & Portable Cooling',
    overview:
      'A purely mechanical, battery-free swing-operated self-winding bidirectional hand fan that captures manual swinging motion in an internal spring mechanism and releases stored mechanical energy to sustain continuous waving airflow.',
    problemStatement:
      'Conventional handheld fans require uninterrupted manual wrist exertion, whereas electric portable fans depend on batteries, motors, electronic circuits, and recharging infrastructure.',
    designConcept:
      'Integrates a rotatable wing panel, pivot joint, winding knob, shaft coupling, spring energy storage element, and a clutch-and-gear transmission inside a compact handle so brief manual swinging charges subsequent self-powered fan motion.',
    workingPrinciple: [
      'The wing panel (1) is rotatably mounted to the handle assembly (2) via a pivot joint (3), linked internally to a shaft coupling arrangement (7), clutch and gear arrangement (5), spring mechanism (4), and winding knob (6).',
      'When the user imparts an initial manual swinging motion, the shaft coupling arrangement (7) transmits motion between the wing panel and the clutch and gear arrangement (5).',
      'During this manual swing, the fan generates immediate airflow while simultaneously winding and storing mechanical potential energy within the spring mechanism (4) (which can also be wound via the winding knob).',
      'Once manual swinging stops, the stored spring energy automatically releases back through the clutch and gear arrangement (5).',
      'The controlled gear release drives sustained rotational waving motion of the wing panel (1), delivering prolonged fanning action with reduced user effort and zero electrical power.',
    ],
    innovationDetails: [
      'Self-winding bidirectional mechanism that harvests energy directly from the user’s natural manual swinging motion.',
      'Zero-electronics mechanical drivetrain combining a pivot joint, shaft coupling, spring mechanism, winding knob, and clutch-gear transmission.',
      'Prolonged autonomous waving continuation after manual input ceases, improving ergonomics and portability without batteries or motors.',
    ],
    engineeringConcepts: [
      'Mechanical Spring Energy Storage',
      'Clutch & Gear Transmission Design',
      'Pivot Joint & Shaft Coupling Kinematics',
      'Energy Conversion & Torque Control',
      'Compact Ergonomic Product Design',
    ],
    applications: [
      'Personal cooling without electricity or batteries',
      'Outdoor, travel, and emergency off-grid use',
      'Recreational, event, and promotional portable devices',
    ],
  },
];
