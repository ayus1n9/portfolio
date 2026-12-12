export interface DossierCard {
  id: string;
  fileName: string;
  identifier: string;
  period: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  tags: string[];
  extraDetails?: {
    label: string;
    items: string[];
  };
}

export const ABOUT_DOSSIER_CARDS: DossierCard[] = [
  {
    id: "exp-01",
    fileName: "VECTR.TXT",
    identifier: "EXP-01 // PRODUCTION APPSEC",
    period: "Sept 2023 – Jan 2026",
    title: "Vectr • Application Security & Dev",
    subtitle: "Software Developer • Hyderabad, Telangana (Web Developer – Application Security & API Hardening)",
    summary:
      "Bridged software engineering and application security by conducting vulnerability assessments on REST APIs, integrating secure code review into CI/CD pipelines, and maintaining production software.",
    highlights: [
      "Conducted vulnerability assessments on FastAPI & Docker REST APIs, mitigating OWASP Top 10 risks prior to deployment.",
      "Hardened Git CI/CD pipelines with automated security reviews and code scanning to prevent production exploits.",
      "Maintained and secured community plugin with 2,000+ active downloads via continuous threat modeling.",
    ],
    tags: ["FastAPI", "Docker", "OWASP Top 10", "CI/CD Review", "Threat Modeling", "2K+ Users"],
    extraDetails: {
      label: "ROLE SPECIFICATIONS",
      items: [
        "Conducted vulnerability assessments on FastAPI and Docker-based REST APIs, implementing security controls to mitigate OWASP Top 10 risks (injection, broken authentication, improper access controls) prior to deployment.",
        "Hardened Git-based CI/CD pipelines by integrating secure code review practices, proactively identifying and remediating application-level security flaws to prevent potential exploitation.",
        "Maintained and secured a production community plugin with 2,000+ active downloads, performing continuous threat modeling and applying security patches to ensure safe usage for a global user base.",
      ],
    },
  },
  {
    id: "edu-01",
    fileName: "EDUCATION.TXT",
    identifier: "EDU-01 // ACADEMIC SPECIALIZATION",
    period: "2023 – 2027",
    title: "VIT-AP University • B.Tech CSE",
    subtitle: "Cybersecurity Specialization • Amaravati, India",
    summary:
      "Engineering rigorous computer science foundations paired with offensive security labs, network defense protocols, and security tool engineering.",
    highlights: [
      "Core coursework in Network Security, Operating Systems, Data Structures & Algorithms, and DBMS.",
      "Building and testing open-source security tool suites with 100+ passing offline automated tests.",
      "Hands-on adversary emulation, network forensics, and packet capture investigations.",
    ],
    tags: ["Network Security", "Operating Systems", "Data Structures", "Forensics Labs", "DBMS"],
    extraDetails: {
      label: "COURSEWORK & FOCUS",
      items: [
        "Network Security",
        "Operating Systems",
        "Data Structures and Algorithms",
        "DBMS",
        "Software Engineering",
        "Actively developing offensive security lab skills and maintaining GitHub projects involving Python scripting, custom attack simulations, and vulnerability assessment.",
      ],
    },
  },
  {
    id: "cert-01",
    fileName: "CERTS.TXT",
    identifier: "CERT-01 // VERIFIED CREDENTIALS",
    period: "Verified Credentials",
    title: "Industry Certifications & Training",
    subtitle: "Cisco Networking Academy & NPTEL",
    summary:
      "Certified foundations in networking architecture, perimeter security, defensive protocols, and modern threat landscapes.",
    highlights: [
      "Cisco Introduction to Cybersecurity — Cisco Networking Academy credential in fundamental network defense.",
      "NPTEL Cybersecurity — Government-accredited program covering cryptographic foundations and security architecture.",
      "Active laboratory practice across Hack The Box, TryHackMe, and PortSwigger Web Security Academy.",
    ],
    tags: ["Cisco Academy", "NPTEL Certified", "Network Protocols", "Perimeter Defense", "Lab Labs"],
    extraDetails: {
      label: "CERTIFIED CREDENTIALS",
      items: [
        "Cisco Introduction to Cybersecurity — Cisco Networking Academy (Certified)",
        "NPTEL Cybersecurity — NPTEL / National Programme on Technology Enhanced Learning (Certified)",
      ],
    },
  },
  {
    id: "lead-01",
    fileName: "LEADERSHIP.TXT",
    identifier: "LEAD-01 // CAMPUS INITIATIVES",
    period: "Active Leadership",
    title: "Technical Leadership & Co-curricular",
    subtitle: "Founder & Co-Founder Roles • Campus Ecosystem",
    summary:
      "Spearheading entrepreneurship and technology initiatives, managing operational budgets, and organizing student technical tracks.",
    highlights: [
      "Founding Partner & Treasurer of Entrepreneurship Club, VIT-AP: managed club operations, sponsorships, and tech events.",
      "Co-Founder of VITAURA Technical Fest: led technical event coordination, student outreach, and hackathon logistics.",
      "Mentored peers in technical workshops and open-source contribution workflows.",
    ],
    tags: ["VITAURA Co-Founder", "E-Club Treasurer", "Tech Operations", "Event Leadership"],
    extraDetails: {
      label: "ROLES",
      items: [
        "Founding Partner & Treasurer — Entrepreneurship Club, VIT-AP: Supported club operations, budgeting, sponsorship, and technical event coordination.",
        "Co-Founder — VITAURA Technical Fest: Contributed to technical event planning, team coordination, and student outreach across technical tracks.",
      ],
    },
  },
];

export const PROJECT_PIPELINES: Record<string, { step: string; detail: string }[]> = {
  nettrace: [
    { step: "1. INTAKE", detail: "SHA-256 & Header Magic" },
    { step: "2. DISSECT", detail: "L4 Tuples, DNS & TLS" },
    { step: "3. SURICATA", detail: "Rule & Beacon Detection" },
    { step: "4. DEFANG", detail: "Defanging (1.1.1[.]1)" },
    { step: "5. ATT&CK", detail: "Incident Report" },
  ],
  threatlens: [
    { step: "1. ANALYST REQ", detail: "IP/Domain Intake" },
    { step: "2. RFC 1918 GATE", detail: "Private IP Shield" },
    { step: "3. SQLITE CACHE", detail: "TTL Quota Guard" },
    { step: "4. API ROUTER", detail: "VT v3 + AbuseIPDB" },
    { step: "5. CONSENSUS", detail: "Threat Verdict" },
  ],
  toposec: [
    { step: "1. GRAPH CONFIG", detail: "YAML Subnets" },
    { step: "2. MODEL PARSER", detail: "Topology Mesh" },
    { step: "3. 6 CORE RULES", detail: "Boundary Verification" },
    { step: "4. SIMULATOR", detail: "Path Traversal" },
    { step: "5. SCORECARD", detail: "Audit Verdict" },
  ],
};
