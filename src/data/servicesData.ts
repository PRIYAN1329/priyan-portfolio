export interface ServiceWorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  category: string;
  badgeLabel: string;
  shortIntro: string;
  detailedDescription: string;
  offerings: string[];
  workflow: ServiceWorkflowStep[];
  tools: string[];
  relatedProjectIds: string[];
  relatedPatentIds: number[];
  disclaimer?: string;
}

export const SERVICES_DETAILS: ServiceDetail[] = [
  {
    id: 'service-1',
    number: '01',
    title: 'Patent Drafting and Design',
    category: 'Intellectual Property & Technical Documentation',
    badgeLabel: 'IP Documentation Support',
    shortIntro:
      'Structured technical patent documentation, engineering invention disclosures, and patent-style CAD illustrations built around real mechanical and electro-mechanical concepts.',
    detailedDescription:
      'I assist inventors, students, and engineering teams in translating raw product concepts into clear, structured technical patent documentation. Drawing from direct experience authoring 7 published Indian Patent Office disclosures across mechanical systems, embedded monitoring hardware, composite structures, and utility devices, this service focuses on technical clarity, structural breakdown, embodiment descriptions, and clean orthographic or isometric concept drawings.',
    offerings: [
      'Structured technical invention disclosure and system architecture documentation',
      'Detailed background, problem statement, objective, and technical working descriptions',
      'Clear component numbering, reference-numeral callouts, and functional breakdowns',
      '2D orthographic, sectional, and isometric CAD patent-style illustration sheets',
      'Support for organizing embodiments, variations, and practical engineering claims structure',
      'Technical diagram cleanup and formatting aligned with Indian patent publication conventions',
    ],
    workflow: [
      {
        step: 'STEP 01',
        title: 'Invention Intake & Concept Review',
        description:
          'Review your core mechanism, functional goal, physical components, and key technical differentiators.',
      },
      {
        step: 'STEP 02',
        title: 'Technical Breakdown & Figures',
        description:
          'Structure system sub-assemblies, reference numerals, and clean CAD concept figures showing key working states.',
      },
      {
        step: 'STEP 03',
        title: 'Technical Draft Assembly',
        description:
          'Compile the background, technical summary, detailed embodiment descriptions, and functional flow clearly.',
      },
      {
        step: 'STEP 04',
        title: 'Review & Documentation Polish',
        description:
          'Refine figure callouts, terminology consistency, and formatting so the technical package is ready for formal review.',
      },
    ],
    tools: ['SolidWorks', '2D Technical Drawing', 'CAD Drafting', 'Patent Illustration Workflow'],
    relatedProjectIds: ['dust-removal-staircase', 'gas-conversion-concept', 'railway-controller'],
    relatedPatentIds: [1, 2, 3, 4, 5, 6, 7],
    disclaimer:
      'Technical documentation and CAD illustration support only. I am not a registered patent attorney or legal agent, and formal legal advice or filing representation should be handled with a qualified IP professional.',
  },
  {
    id: 'service-2',
    number: '02',
    title: 'Project Making',
    category: 'Engineering Prototypes & Functional Builds',
    badgeLabel: 'Hardware & Concept Build',
    shortIntro:
      'End-to-end mechanical, electro-mechanical, and academic engineering project development from CAD architecture to working prototype documentation.',
    detailedDescription:
      'From initial problem framing through structural modeling, actuator or sensor integration concepts, and functional validation, I help build practical mechanical and hardware engineering projects. Whether developing an automated mechanism, industrial machine concept, safety monitoring system, or academic capstone prototype, every build prioritizes clear engineering logic, manufacturability, and presentable technical documentation.',
    offerings: [
      'Complete mechanical concept architecture and functional subsystem design',
      '3D SolidWorks assembly modeling for frames, housings, and moving mechanisms',
      'Integration planning for sensors, microcontrollers, motors, and monitoring modules',
      'Sheet metal, linkage, and fabrication-ready component detailing',
      'Prototype assembly troubleshooting, design iteration, and test-case structuring',
      'Presentation-ready visual renders, technical summaries, and demonstration support',
    ],
    workflow: [
      {
        step: 'STEP 01',
        title: 'Scope & Constraint Definition',
        description:
          'Define functional targets, operating environment, component budget, and build timeline.',
      },
      {
        step: 'STEP 02',
        title: 'Architecture & 3D Design',
        description:
          'Model the complete assembly, enclosures, mounting geometry, and actuator/sensor layout in SolidWorks.',
      },
      {
        step: 'STEP 03',
        title: 'Prototype Build & Integration',
        description:
          'Coordinate fabrication, hardware layout, and subsystem assembly with iterative geometry adjustments.',
      },
      {
        step: 'STEP 04',
        title: 'Testing & Final Handover',
        description:
          'Verify mechanical fit, operational behavior, and deliver organized CAD files and project documentation.',
      },
    ],
    tools: ['SolidWorks', 'SolidWorks CAM', 'Embedded Systems Integration', 'Hardware Prototyping'],
    relatedProjectIds: [
      'liquid-nitrogen-battery',
      'automated-grass-cutter',
      'railway-controller',
      'underwater-body',
      'surface-grinding-machine',
      'gas-conversion-concept',
    ],
    relatedPatentIds: [],
  },
  {
    id: 'service-3',
    number: '03',
    title: 'Journal Paper Making',
    category: 'Technical Writing & Research Documentation',
    badgeLabel: 'Research Manuscript Prep',
    shortIntro:
      'Clear, structured engineering research manuscripts, methodology write-ups, technical figures, and publication-formatted project documentation.',
    detailedDescription:
      'I support students, researchers, and engineering project teams in transforming raw experimental notes, CAD studies, and prototype results into cohesive technical manuscripts. The focus is on clear engineering narrative, logical section flow, high-clarity technical diagrams, structured methodology explanation, and clean manuscript formatting.',
    offerings: [
      'Manuscript structuring: Abstract, Introduction, Methodology, System Design, and Results',
      'Clear technical writing that explains mechanical principles and system behavior accurately',
      'Clean CAD block diagrams, assembly views, and labeled system figures for papers',
      'Conversion of project reports or prototype notes into concise technical sections',
      'Table organization, parameter summaries, and consistent nomenclature formatting',
      'Language tightening and technical clarity edits prior to submission review',
    ],
    workflow: [
      {
        step: 'STEP 01',
        title: 'Research Material Audit',
        description:
          'Collect existing project notes, experimental observations, CAD models, and target format guidelines.',
      },
      {
        step: 'STEP 02',
        title: 'Structured Outline & Figures',
        description:
          'Map section flow and prepare crisp technical schematics, labeled CAD views, and process diagrams.',
      },
      {
        step: 'STEP 03',
        title: 'Technical Drafting',
        description:
          'Write clear, objective engineering sections explaining design rationale, workflow, and observed outcomes.',
      },
      {
        step: 'STEP 04',
        title: 'Formatting & Consistency Pass',
        description:
          'Verify figure callouts, section numbering, units, and formatting consistency across the manuscript.',
      },
    ],
    tools: ['Technical Documentation', 'SolidWorks Visuals', 'Engineering Analysis Formatting', 'CAD Diagrams'],
    relatedProjectIds: [
      'liquid-nitrogen-battery',
      'cpu-sheet-metal',
      'cam-simulation',
      'underwater-body',
    ],
    relatedPatentIds: [],
  },
  {
    id: 'service-4',
    number: '04',
    title: '3D CAD Modelling & Technical Drawing',
    category: 'Mechanical Design & Production Drafting',
    badgeLabel: 'SolidWorks CAD & Drafting',
    shortIntro:
      'Precision 3D part modeling, multi-part SolidWorks assemblies, sheet metal enclosures, and clean 2D engineering drawings ready for manufacturing.',
    detailedDescription:
      'I create accurate, feature-clean 3D CAD models and structured 2D manufacturing drawings tailored for fabrication, academic showcases, and product development. Work spans parametric solid parts, complex multi-component assemblies, sheet metal housings with bend relief planning, and properly dimensioned orthographic, section, and exploded drawing sheets.',
    offerings: [
      'Parametric 3D solid modeling for mechanical components, housings, and enclosures',
      'Multi-part SolidWorks assemblies with motion mates, clearances, and interference checks',
      'Sheet metal modeling, bend allowances, louver/vent cutouts, and flat-pattern preparation',
      '2D engineering drawings with orthographic projections, section views, and BOM callouts',
      'Exploded assembly views and clean presentation visuals for technical portfolios or reviews',
      'Design revisions from hand sketches, reference photos, or existing dimensional specs',
    ],
    workflow: [
      {
        step: 'STEP 01',
        title: 'Requirement & Dimension Intake',
        description:
          'Gather reference sketches, target dimensions, mating constraints, and intended manufacturing process.',
      },
      {
        step: 'STEP 02',
        title: 'Parametric 3D Modeling',
        description:
          'Build clean, editable SolidWorks parts and structured assemblies with proper mate hierarchy.',
      },
      {
        step: 'STEP 03',
        title: '2D Technical Drawing Sheet',
        description:
          'Generate standardized orthographic, isometric, section, and detailed views with clear dimensioning.',
      },
      {
        step: 'STEP 04',
        title: 'Verification & Deliverable Export',
        description:
          'Check clearances and export native CAD, neutral formats (STEP/IGES), and clean drawing sheets.',
      },
    ],
    tools: ['SolidWorks', 'Sheet Metal CAD', '2D Engineering Drawings', 'Assembly & Exploded Views'],
    relatedProjectIds: [
      'cpu-sheet-metal',
      'smartwatch',
      'underwater-body',
      'turning-operation',
      'miniature-pot',
      'cam-simulation',
    ],
    relatedPatentIds: [],
  },
  {
    id: 'service-5',
    number: '05',
    title: 'CAD Instruction & CAM Simulation',
    category: 'Design Training & Toolpath Verification',
    badgeLabel: 'Training & CAM Workflow',
    shortIntro:
      'Hands-on SolidWorks CAD guidance alongside CAM machining setup, turning/milling toolpath simulation, and visual verification workflows.',
    detailedDescription:
      'I provide structured CAD instruction for learners building real engineering fluency in SolidWorks, paired with practical CAM simulation services for CNC turning and milling workflows. From parametric sketching habits and assembly discipline to stock definition, operation sequencing, and toolpath simulation checks, every session focuses on practical, reproducible engineering skill.',
    offerings: [
      'One-on-one or guided SolidWorks training from core sketching to assemblies and drawings',
      'Practical modeling exercises centered on manufacturable mechanical parts and enclosures',
      'CAM stock setup, coordinate origin alignment, and machining feature recognition',
      'Turning and milling toolpath strategy setup (roughing, finishing, facing, profiling)',
      'Visual material-removal simulation to inspect tool clearance and collision risks early',
      'Clear walkthroughs explaining machining sequence logic and tool selection trade-offs',
    ],
    workflow: [
      {
        step: 'STEP 01',
        title: 'Skill Goal or Part Assessment',
        description:
          'Identify whether you need guided CAD instruction, CAM toolpath simulation, or both on a specific part.',
      },
      {
        step: 'STEP 02',
        title: 'Model & Stock Preparation',
        description:
          'Prepare clean SolidWorks geometry, stock boundaries, and datum alignment for machining.',
      },
      {
        step: 'STEP 03',
        title: 'Instruction / Toolpath Setup',
        description:
          'Demonstrate parametric CAD workflow step-by-step or configure roughing and finishing CAM operations.',
      },
      {
        step: 'STEP 04',
        title: 'Simulation & Review',
        description:
          'Run visual cutting simulation, review cycle clarity, and share structured notes or reusable practice files.',
      },
    ],
    tools: ['SolidWorks', 'SolidWorks CAM', 'CNC Toolpath Simulation', 'Turning & Milling Workflows'],
    relatedProjectIds: ['cam-simulation', 'turning-operation', 'cpu-sheet-metal', 'smartwatch'],
    relatedPatentIds: [],
  },
];
