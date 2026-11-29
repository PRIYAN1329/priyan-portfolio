export type CertificateFilterCategory =
  | 'All'
  | 'Technical Achievements'
  | 'Certifications'
  | 'Internships'
  | 'Symposiums'
  | 'Software & CAD'
  | 'Competitions';

export const CERTIFICATE_FILTERS: CertificateFilterCategory[] = [
  'All',
  'Technical Achievements',
  'Certifications',
  'Internships',
  'Symposiums',
  'Software & CAD',
  'Competitions',
];

export interface CertificateRecord {
  id: number;
  title: string;
  organization: string;
  category: string;
  filterCategories: Exclude<CertificateFilterCategory, 'All'>[];
  date: string;
  description: string;
  skills: string[];
  image: string;
  certificateType: string;
  highlights: string[];
  credentialDetails: string;
  verified: boolean;
}

export const CERTIFICATIONS: CertificateRecord[] = [
  {
    id: 1,
    title: 'Paper Presentation – CARE TECH FEST 25',
    organization: 'CARE College of Engineering, Trichy',
    category: 'Technical Achievement / Paper Presentation',
    filterCategories: ['Technical Achievements', 'Symposiums', 'Competitions'],
    date: '16 October 2025',
    description:
      'Awarded I Prize in the Paper Presentation event at CARE TECH FEST 25, a National Level Technical Symposium organized at CARE College of Engineering in association with the Institution’s Innovation Council. Presenting technical work in an academic symposium builds clarity in communicating engineering ideas, structured technical reasoning, and confidence in defending concepts before evaluators.',
    skills: [
      'Technical Paper Presentation',
      'Engineering Communication',
      'Technical Documentation',
      'Academic Symposium Presentation',
    ],
    image: '/assets/certificate/paper-presentation.jpeg',
    certificateType: 'Certificate of Achievement',
    highlights: [
      'Secured I Prize in Paper Presentation',
      'CARE TECH FEST ’25 – National Level Technical Symposium',
      'CARE College of Engineering, Trichy (16th October 2025)',
    ],
    credentialDetails: 'Certificate of Achievement · I Prize · CARE TECH FEST ’25',
    verified: true,
  },
  {
    id: 2,
    title: 'Innovistra – CARE TECH FEST 25',
    organization: 'CARE College of Engineering, Trichy',
    category: 'Technical Symposium Participation',
    filterCategories: ['Symposiums'],
    date: '16 October 2025',
    description:
      'Participated in the Innovistra event during CARE TECH FEST 25, a National Level Technical Symposium held at CARE College of Engineering. Participating in inter-collegiate technical symposiums provides practical exposure to emerging engineering concepts, peer interaction, and collaborative academic learning.',
    skills: [
      'Technical Symposium Participation',
      'Innovation & Ideation',
      'Engineering Exposure',
      'Collaborative Learning',
    ],
    image: '/assets/certificate/innovistra.jpeg',
    certificateType: 'Certificate of Participation',
    highlights: [
      'Active participation in Innovistra',
      'CARE TECH FEST ’25 – National Level Technical Symposium',
      'CARE College of Engineering, Trichy (16th October 2025)',
    ],
    credentialDetails: 'Certificate of Participation · Innovistra · CARE TECH FEST ’25',
    verified: true,
  },
  {
    id: 3,
    title: 'Hydrogen Generation – Tech Marathon 2K24',
    organization: 'K. Ramakrishnan College of Technology',
    category: 'Technical Project / Symposium',
    filterCategories: ['Technical Achievements', 'Symposiums', 'Competitions'],
    date: '04 September 2024',
    description:
      'Presented a project titled "Hydrogen Generation" and won II Prize in TECH MARATHON – 2K24, organized by the Department of Science & Humanities in association with the Homi Bhabha Science Club, English Literary Club, and Muthamizh Mandram at K. Ramakrishnan College of Technology. The event provided an opportunity to demonstrate an energy-focused technical concept and present engineering ideas competitively.',
    skills: [
      'Hydrogen Generation Concept',
      'Project Presentation',
      'Applied Science & Engineering',
      'Technical Demonstration',
    ],
    image: '/assets/certificate/hydrogen-tech-marathon.jpeg',
    certificateType: 'Certificate of Appreciation',
    highlights: [
      'Won II Prize for project "Hydrogen Generation"',
      'TECH MARATHON – 2K24 (04th Sep, 2024)',
      'K. Ramakrishnan College of Technology (Autonomous), Tiruchirappalli',
    ],
    credentialDetails: 'Certificate of Appreciation · II Prize · TECH MARATHON – 2K24',
    verified: true,
  },
  {
    id: 4,
    title: 'Diploma in Advanced Computer Programming',
    organization: 'Soft & Soft Computers / I.T. Education',
    category: 'Professional Technical Certification',
    filterCategories: ['Certifications', 'Software & CAD'],
    date: 'Jan 2025 – Jun 2025',
    description:
      'Completed a six-month Diploma in Advanced Computer Programming (Jan 2025 to Jun 2025) at Soft & Soft Computers I.T. Education, an ISO 9001:2015 and ISO 29990:2010 certified institution. Advanced programming training builds structured problem-solving ability, programming logic, coding discipline, and practical database and software development skills that complement engineering and embedded systems projects.',
    skills: ['C', 'C++', 'Java', 'Python', 'MySQL'],
    image: '/assets/certificate/advanced-computer-programming.jpeg',
    certificateType: 'Diploma Certificate',
    highlights: [
      'Six-month Diploma (Jan ’25 to Jun ’25)',
      'Covered C, C++, Java, Python, and MySQL',
      'Reg. No. 24357 · C.No. 6596',
    ],
    credentialDetails: 'Reg. No. 24357 · C.No. 6596 · ISO 9001:2015 & ISO 29990:2010',
    verified: true,
  },
  {
    id: 5,
    title: 'OG TECH 2K24 – National Level Technical Symposium',
    organization: 'M.A.M. College of Engineering',
    category: 'Technical Symposium Participation',
    filterCategories: ['Symposiums'],
    date: '18 October 2024',
    description:
      'Participated in the National Level Technical Symposium "OG TECH 2K24" organized by the Department of Information Technology at M.A.M. College of Engineering, Tiruchirappalli. Attending national-level symposiums broadens technical exposure across engineering disciplines and encourages active participation in campus technology events.',
    skills: [
      'Inter-Collegiate Participation',
      'Technical Event Engagement',
      'Teamwork & Campus Collaboration',
    ],
    image: '/assets/certificate/og-tech-symposium.jpeg',
    certificateType: 'Certificate of Participation',
    highlights: [
      'National Level Technical Symposium "OG TECH 2K24"',
      'Organized by Department of Information Technology (18th October 2024)',
      'M.A.M. College of Engineering, Tiruchirappalli',
    ],
    credentialDetails: 'Certificate of Participation · OG TECH 2K24',
    verified: true,
  },
  {
    id: 6,
    title: 'Internship – Jagannathan Engineering Works',
    organization: 'Jagannathan Engineering Works',
    category: 'Internship / Industry Experience',
    filterCategories: ['Internships'],
    date: '15 June 2026 – 30 June 2026',
    description:
      'Successfully completed an industrial internship from 15.06.2026 to 30.06.2026 at Jagannathan Engineering Works (an ISO 9001:2015 certified VTL, Horizontal and Floor Boring Machine BHEL, NTPC & IBR approved firm in Vengur, Trichy). During this internship as a 3rd Year Mechanical Engineering student, I gained practical exposure to industrial mechanical engineering concepts, shop-floor operations, and real-world manufacturing practices.',
    skills: [
      'Industrial Mechanical Exposure',
      'Shop-Floor Engineering Practices',
      'Heavy Machining Environment',
      'Workplace Discipline & Observation',
    ],
    image: '/assets/certificate/internship-jagannathan.jpeg',
    certificateType: 'Internship Certificate',
    highlights: [
      'Duration: 15.06.2026 to 30.06.2026 (Issued 30.06.2026)',
      'ISO 9001:2015 Certified · BHEL, NTPC & IBR Approved Firm',
      'Ref No: JEW / HR / IC / 2026-2027 / 003',
    ],
    credentialDetails: 'Ref No: JEW / HR / IC / 2026-2027 / 003 · Trichy',
    verified: true,
  },
  {
    id: 7,
    title: 'Bug Raid Champion',
    organization: 'Code Galatta',
    category: 'Competition Achievement',
    filterCategories: ['Competitions'],
    date: '22 November 2026',
    description:
      'Earned the Challenge Completion Certificate for Bug Raid Champion through Code Galatta at Cogtis Technologies Pvt Ltd. Debugging-focused challenges strengthen systematic error identification, logical tracing, analytical thinking, and rapid problem-solving under time constraints.',
    skills: [
      'Debugging & Error Identification',
      'Logical Reasoning',
      'Analytical Problem Solving',
      'Code Inspection',
    ],
    image: '/assets/certificate/bug-raid-champion.jpeg',
    certificateType: 'Challenge Completion Certificate',
    highlights: [
      'Completed Bug Raid Champion challenge',
      'Issued on 22/11/26 at Cogtis Technologies Pvt Ltd',
      'Certificate No. 032160',
    ],
    credentialDetails: 'Certificate No. 032160 · Code Galatta',
    verified: true,
  },
  {
    id: 8,
    title: 'Programming in Java – NPTEL Elite',
    organization: 'NPTEL / SWAYAM / IIT Kharagpur',
    category: 'Academic Certification',
    filterCategories: ['Certifications'],
    date: 'Jul – Oct 2025',
    description:
      'Successfully completed the 12-week "Programming In Java" NPTEL Online Certification course offered by IIT Kharagpur (Jul–Oct 2025), achieving Elite status with a consolidated score of 83% (23.66/25 in online assignments and 59.75/75 in the proctored exam) among 26,183 certified candidates. The course develops Java programming fundamentals, object-oriented design with classes and objects, structured programming logic, and core software development concepts.',
    skills: [
      'Java Programming Fundamentals',
      'Object-Oriented Programming',
      'Classes & Objects',
      'Programming Logic',
      'Structured Software Development',
    ],
    image: '/assets/certificate/nptel-programming-java.jpeg',
    certificateType: 'NPTEL Elite Certification',
    highlights: [
      'Elite Certification · Consolidated Score: 83%',
      'Online Assignments: 23.66/25 · Proctored Exam: 59.75/75',
      '12-Week Course · IIT Kharagpur (3 or 4 Credits Recommended)',
    ],
    credentialDetails: 'Roll No: NPTEL25CS110S470500577 · Jul–Oct 2025',
    verified: true,
  },
  {
    id: 9,
    title: 'Mechanical Design & Simulation',
    organization: 'CADPOINT',
    category: 'Technical Software Certification',
    filterCategories: ['Certifications', 'Software & CAD'],
    date: '06 September 2026',
    description:
      'Awarded the Certificate of Excellence upon completing the Certificate Course in Mechanical Designing at CADPOINT Authorized Training Centre, specializing in SolidWorks 2024 and GD & T (Geometric Dimensioning and Tolerancing). Mechanical design training focuses on creating accurate parametric 3D components, assemblies, and tolerance-controlled engineering drawings ready for manufacturing.',
    skills: [
      'SolidWorks 2024',
      'GD & T (Geometric Dimensioning & Tolerancing)',
      'Mechanical Component Design',
      'Parametric 3D CAD Modelling',
    ],
    image: '/assets/certificate/cadpoint-mechanical-design.jpg',
    certificateType: 'Certificate of Excellence',
    highlights: [
      'Certificate Course in Mechanical Designing',
      'Softwares Specialized: SolidWorks 2024, GD & T',
      'Issued 06 September 2026 · Reg. No: CADS17052632897',
    ],
    credentialDetails: 'Reg. No: CADS17052632897 · CADPOINT Nagapattinam',
    verified: true,
  },
  {
    id: 10,
    title: 'Mechanical Analysis & Simulation',
    organization: 'CADPOINT',
    category: 'Technical Software Certification',
    filterCategories: ['Certifications', 'Software & CAD'],
    date: '06 September 2026',
    description:
      'Awarded the Certificate of Excellence upon completing the Certificate Course in Mechanical Analysis & Simulations at CADPOINT Authorized Training Centre, specializing in Ansys V18.2. Mechanical analysis and simulation help engineers evaluate structural and physical design behavior computationally to verify performance before physical prototyping.',
    skills: [
      'Ansys V18.2',
      'Mechanical Analysis & Simulation',
      'Engineering Design Evaluation',
      'CAE Workflow Fundamentals',
    ],
    image: '/assets/certificate/cadpoint-mechanical-analysis.jpg',
    certificateType: 'Certificate of Excellence',
    highlights: [
      'Certificate Course in Mechanical Analysis & Simulations',
      'Softwares Specialized: Ansys V18.2',
      'Issued 06 September 2026 · Reg. No: CADS17052632898',
    ],
    credentialDetails: 'Reg. No: CADS17052632898 · CADPOINT Nagapattinam',
    verified: true,
  },
  {
    id: 11,
    title: 'Advanced AutoCAD 2024 – 2D & 3D',
    organization: 'CADPOINT',
    category: 'Technical Software Certification',
    filterCategories: ['Certifications', 'Software & CAD'],
    date: '06 September 2026',
    description:
      'Awarded the Certificate of Excellence upon completing the Certificate Course in Mechanical CAD at CADPOINT Authorized Training Centre, specializing in Autodesk AutoCAD 2024 (2D & 3D). Training in 2D drafting and 3D CAD modelling supports precise technical drawing, orthographic representation, CAD-based component design, and clear engineering visualization.',
    skills: [
      'Autodesk AutoCAD 2024',
      '2D Drafting',
      'Technical Drawing',
      '3D CAD Modelling',
      'Engineering Visualization',
    ],
    image: '/assets/certificate/cadpoint-autocad-2024.jpg',
    certificateType: 'Certificate of Excellence',
    highlights: [
      'Certificate Course in Mechanical CAD',
      'Softwares Specialized: Autodesk AutoCAD 2024 (2D & 3D)',
      'Issued 06 September 2026 · Reg. No: CADS17052632896',
    ],
    credentialDetails: 'Reg. No: CADS17052632896 · CADPOINT Nagapattinam',
    verified: true,
  },
];
