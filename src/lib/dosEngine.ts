import { PORTFOLIO_DATA, Project } from "@/data/portfolioData";
import { ABOUT_DOSSIER_CARDS, DossierCard, PROJECT_PIPELINES } from "@/data/aboutDossier";
import { getDailyMediaNews, MediaCard } from "@/data/mediaNewsData";

export type DosDir = "ROOT" | "EXPERIENCE" | "PROJECTS" | "ARSENAL" | "MEDIA" | "CONTACT";

export interface DosDirEntry {
  name: string;
  ext?: string;
  kind: "DIR" | "EXE" | "TXT" | "MD" | "PDF" | "URL";
  sizeDisplay: string;
  dateDisplay: string;
  description: string;
  runCommand?: string;
  href?: string;
  external?: boolean;
}

export type DosLineTone = "default" | "bright" | "green" | "cyan" | "amber" | "red" | "dim";

export interface DosEntryData {
  id: string;
  promptPath: string;
  command: string;
  kind:
    | "welcome"
    | "text"
    | "error"
    | "dir"
    | "about"
    | "projects-list"
    | "project-run"
    | "arsenal"
    | "media"
    | "contact"
    | "resume";
  tone?: "standard" | "success" | "alert";
  textLines?: { text: string; tone?: DosLineTone }[];
  dirPath?: string;
  dirEntries?: DosDirEntry[];
  dossierCards?: DossierCard[];
  project?: Project;
  simulationOutput?: string;
  pipelineSteps?: { step: string; detail: string }[];
  mediaCards?: MediaCard[];
  mediaDate?: string;
  links?: { label: string; url: string; external?: boolean }[];
  plainText: string;
}

export const DOS_PROMPT_PATHS: Record<DosDir, string> = {
  ROOT: "C:\\AYUSH",
  EXPERIENCE: "C:\\AYUSH\\EXPERIENCE",
  PROJECTS: "C:\\AYUSH\\PROJECTS",
  ARSENAL: "C:\\AYUSH\\ARSENAL",
  MEDIA: "C:\\AYUSH\\MEDIA",
  CONTACT: "C:\\AYUSH\\CONTACT",
};

export const DIRECTORY_CONTENTS: Record<DosDir, DosDirEntry[]> = {
  ROOT: [
    {
      name: "EXPERIENCE",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Work experience, VIT-AP education, certs & leadership",
      runCommand: "CD EXPERIENCE",
    },
    {
      name: "PROJECTS",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Security tooling executables & forensic pipelines",
      runCommand: "CD PROJECTS",
    },
    {
      name: "ARSENAL",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Red/Blue tooling matrix & CTF wargame platforms",
      runCommand: "CD ARSENAL",
    },
    {
      name: "MEDIA",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Live cyber threat dispatch news wire",
      runCommand: "CD MEDIA",
    },
    {
      name: "CONTACT",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "GitHub, Email & LinkedIn transmission channels",
      runCommand: "CD CONTACT",
    },
    {
      name: "NETTRACE.EXE",
      kind: "EXE",
      sizeDisplay: "9,314",
      dateDisplay: "10-12-26  05:27p",
      description: "NetTrace - Malware Traffic & Network Threat Hunting Pipeline",
      runCommand: "NETTRACE.EXE",
    },
    {
      name: "THREATLENS.EXE",
      kind: "EXE",
      sizeDisplay: "12,753",
      dateDisplay: "10-12-26  05:27p",
      description: "ThreatLens - Automated SOC Threat Intelligence & IOC Enrichment",
      runCommand: "THREATLENS.EXE",
    },
    {
      name: "TOPOSEC.EXE",
      kind: "EXE",
      sizeDisplay: "8,420",
      dateDisplay: "10-12-26  05:20p",
      description: "TopoSec / BreachMap - Network Topology Validator",
      runCommand: "TOPOSEC.EXE",
    },
    {
      name: "EMAIL-ANALYZER.EXE",
      kind: "EXE",
      sizeDisplay: "6,240",
      dateDisplay: "10-12-26  05:15p",
      description: "MailSleuth - Email & Phishing Analyzer",
      runCommand: "EMAIL-ANALYZER.EXE",
    },
    {
      name: "SECURITY-MONITOR.EXE",
      kind: "EXE",
      sizeDisplay: "7,890",
      dateDisplay: "10-12-26  05:10p",
      description: "Security-Monitor - NIST-Aligned Firewall & Log Analyzer",
      runCommand: "SECURITY-MONITOR.EXE",
    },
    {
      name: "PASSWORD-ANALYZER.EXE",
      kind: "EXE",
      sizeDisplay: "4,960",
      dateDisplay: "10-12-26  05:05p",
      description: "Password-Analyzer - Entropy Modeling & Breach Resilience",
      runCommand: "PASSWORD-ANALYZER.EXE",
    },
    {
      name: "ABOUT.TXT",
      kind: "TXT",
      sizeDisplay: "2,048",
      dateDisplay: "10-12-26  04:50p",
      description: "Operator profile, quick stats & academic credentials",
      runCommand: "TYPE ABOUT.TXT",
    },
    {
      name: "README.TXT",
      kind: "TXT",
      sizeDisplay: "1,536",
      dateDisplay: "10-12-26  04:45p",
      description: "AYUSH-DOS quick command reference",
      runCommand: "HELP",
    },
    {
      name: "INCIDENT.MD",
      kind: "MD",
      sizeDisplay: "4,120",
      dateDisplay: "10-12-26  04:50p",
      description: "Sample SOC Incident Report (INC-2026-001)",
      runCommand: "TYPE INCIDENT.MD",
    },
    {
      name: "RESUME.PDF",
      kind: "PDF",
      sizeDisplay: "172,032",
      dateDisplay: "10-12-26  05:38p",
      description: "Ayush Singh Official Curriculum Vitae (PDF)",
      runCommand: "RESUME",
    },
  ],
  EXPERIENCE: [
    {
      name: "..",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Parent directory (C:\\AYUSH)",
      runCommand: "CD ..",
    },
    ...ABOUT_DOSSIER_CARDS.map((c) => ({
      name: c.fileName,
      kind: "TXT" as const,
      sizeDisplay: "2,400",
      dateDisplay: "10-12-26  05:00p",
      description: `${c.identifier} — ${c.title}`,
      runCommand: `TYPE ${c.fileName}`,
    })),
  ],
  PROJECTS: [
    {
      name: "..",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Parent directory (C:\\AYUSH)",
      runCommand: "CD ..",
    },
    {
      name: "NETTRACE.EXE",
      kind: "EXE",
      sizeDisplay: "9,314",
      dateDisplay: "10-12-26  05:27p",
      description: "SEC-01 // PCAP FORENSICS — NetTrace",
      runCommand: "NETTRACE.EXE",
    },
    {
      name: "THREATLENS.EXE",
      kind: "EXE",
      sizeDisplay: "12,753",
      dateDisplay: "10-12-26  05:27p",
      description: "SEC-02 // THREAT INTEL — ThreatLens",
      runCommand: "THREATLENS.EXE",
    },
    {
      name: "TOPOSEC.EXE",
      kind: "EXE",
      sizeDisplay: "8,420",
      dateDisplay: "10-12-26  05:20p",
      description: "SEC-03 // ARCHITECTURE DEFENSE — TopoSec / BreachMap",
      runCommand: "TOPOSEC.EXE",
    },
    {
      name: "EMAIL-ANALYZER.EXE",
      kind: "EXE",
      sizeDisplay: "6,240",
      dateDisplay: "10-12-26  05:15p",
      description: "SEC-04 // PHISHING ANALYSIS — MailSleuth",
      runCommand: "EMAIL-ANALYZER.EXE",
    },
    {
      name: "SECURITY-MONITOR.EXE",
      kind: "EXE",
      sizeDisplay: "7,890",
      dateDisplay: "10-12-26  05:10p",
      description: "SEC-05 // RED/BLUE OPERATIONS — Security-Monitor",
      runCommand: "SECURITY-MONITOR.EXE",
    },
    {
      name: "PASSWORD-ANALYZER.EXE",
      kind: "EXE",
      sizeDisplay: "4,960",
      dateDisplay: "10-12-26  05:05p",
      description: "SEC-06 // CREDENTIAL DEFENSE — Password-Analyzer",
      runCommand: "PASSWORD-ANALYZER.EXE",
    },
  ],
  ARSENAL: [
    {
      name: "..",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Parent directory (C:\\AYUSH)",
      runCommand: "CD ..",
    },
    ...PORTFOLIO_DATA.skills.map((cat) => ({
      name: `${cat.code}.TXT`,
      kind: "TXT" as const,
      sizeDisplay: "1,850",
      dateDisplay: "10-12-26  04:30p",
      description: cat.title,
      runCommand: `TYPE ${cat.code}.TXT`,
    })),
    {
      name: "CTF-LABS.TXT",
      kind: "TXT",
      sizeDisplay: "1,120",
      dateDisplay: "10-12-26  04:30p",
      description: "CTF Platforms, Wargames & Hands-On Security Labs",
      runCommand: "TYPE CTF-LABS.TXT",
    },
  ],
  MEDIA: [
    {
      name: "..",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Parent directory (C:\\AYUSH)",
      runCommand: "CD ..",
    },
    {
      name: "DISPATCH.TXT",
      kind: "TXT",
      sizeDisplay: "4,096",
      dateDisplay: "10-12-26  00:00a",
      description: "Live Cyber Threat Dispatch (8 Daily Stories)",
      runCommand: "MEDIA",
    },
  ],
  CONTACT: [
    {
      name: "..",
      kind: "DIR",
      sizeDisplay: "<DIR>",
      dateDisplay: "10-12-26  06:00p",
      description: "Parent directory (C:\\AYUSH)",
      runCommand: "CD ..",
    },
    {
      name: "CHANNELS.TXT",
      kind: "TXT",
      sizeDisplay: "640",
      dateDisplay: "10-12-26  04:00p",
      description: "Direct transmission endpoints",
      runCommand: "CONTACT",
    },
    {
      name: "GITHUB.URL",
      kind: "URL",
      sizeDisplay: "128",
      dateDisplay: "10-12-26  04:00p",
      description: PORTFOLIO_DATA.personal.github,
      href: PORTFOLIO_DATA.personal.github,
      external: true,
    },
    {
      name: "LINKEDIN.URL",
      kind: "URL",
      sizeDisplay: "128",
      dateDisplay: "10-12-26  04:00p",
      description: PORTFOLIO_DATA.personal.linkedin,
      href: PORTFOLIO_DATA.personal.linkedin,
      external: true,
    },
    {
      name: "EMAIL.URL",
      kind: "URL",
      sizeDisplay: "128",
      dateDisplay: "10-12-26  04:00p",
      description: PORTFOLIO_DATA.personal.email,
      href: `mailto:${PORTFOLIO_DATA.personal.email}`,
      external: false,
    },
  ],
};

const SIMULATION_OUTPUTS: Record<string, (arg: string) => { output: string; tone: "success" | "alert" | "standard" }> = {
  nettrace: () => ({
    tone: "success",
    output: `[STAGE 1: INTAKE & INTEGRITY]
  Loading capture: /evidence/malware_samples/session_2026_03.pcap
  Cryptographic Hash (SHA-256): 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
  Forensic Header Verification: PCAP-TCPDUMP Magic (0xa1b2c3d4) -> VALID (Immutable)

[STAGE 2: METADATA & FLOW EXTRACTION]
  - Dissected L4 5-Tuples: 2,140 bidirectional connections
  - DNS Queries Resolved: 47 unique domains
  - TLS Handshakes Extracted: 31 SNI records (Payload encrypted; metadata logged)

[STAGE 3: SURICATA IDS OFFLINE EVALUATION]
  - [ALERT] ET TROJAN RedLine Stealer Initial Checkin Attempt (SID: 2034912)
  - [ALERT] Suspicious Dynamic DNS Query: api.cloud-sync-update[.]top

[STAGE 4: INDICATOR DEFANGING & UTC TIMELINE]
  - Defanged IOC: hxxps://185.220.101[.]5:443/api/payload.bin
  - Defanged Domain: cloud-sync-update[.]top
  - Timeline correlation unified to ISO-8601 UTC across flows & alerts.
[COMPLETE] Executive Incident Report generated: incident-report.md (ATT&CK T1071.001)`,
  }),
  threatlens: (arg: string) => {
    const targetIoc = arg || "185.220.101.5";
    if (targetIoc.startsWith("192.168.") || targetIoc.startsWith("10.") || targetIoc.startsWith("127.")) {
      return {
        tone: "alert",
        output: `[VALIDATOR] Scoping target: ${targetIoc}
[ERROR] BLOCKED BY RFC 1918 SAFETY POLICY:
  Target IP falls within private non-routable address space.
  ThreatLens pre-flight filter prevented internal topology leak to external threat APIs.
  Verdict: LOCAL_RECON_ONLY (No external query executed).`,
      };
    }
    return {
      tone: "alert",
      output: `[VALIDATOR] Scoping target IP: ${targetIoc} (Public Routable IPv4) -> OK
[CACHE] Checking local SQLite persistent cache... Cache miss.
[PROVIDER: VIRUSTOTAL v3] Querying endpoint /api/v3/ip_addresses/${targetIoc}...
  - Malicious engines detected: 43 / 74
  - ASN: AS16276 (OVH SAS)
[PROVIDER: ABUSEIPDB v2] Querying endpoint /api/v2/check...
  - Abuse Confidence Score: 98%
  - Total Reports: 1,280 within last 30 days
[NORMALIZER] Consensus Analysis:
  - Consensus Verdict: CRITICAL_RISK_SUSPECTED_C2
  - Warning Caveats: Active Tor Exit Node / Proxy observed in past 72h.
[OUTPUT] Triage record saved to reports/triage_${targetIoc.replace(/\./g, "_")}.json (Audit ready)`,
    };
  },
  toposec: () => ({
    tone: "alert",
    output: `[TOPOSEC ENGINE v1.2] Executing 6 Core Architecture Rules against 'prod_topology.yaml':
  [PASS] RULE 1 [DMZ Segregation]: Public services isolated in VLAN 20 -> PASS
  [PASS] RULE 2 [Perimeter Firewall]: Ingress ports restricted to 443/80 -> PASS
  [FAIL] RULE 3 [Admin Interface Isolation]: SSH (port 22) exposed from DMZ to Core Database! -> VIOLATION
  [PASS] RULE 4 [Egress Filtering]: Outbound direct SMB (port 445) dropped -> PASS
  [PASS] RULE 5 [Subnet Masking]: No flat routing detected across tenant zones -> PASS
  [PASS] RULE 6 [WAF Placement]: Ingress traffic routes through Reverse Proxy -> PASS

[SIMULATION ENGINE] Packet traversal test from untrusted ingress:
  Path: Ingress -> FW-01 -> DMZ-Web -> [EXPLOIT TRAVERSAL] -> DB-Internal (BLOCKED BY POLICY CHECK)
[RESULT] 5 Rules Passed, 1 Architectural Violation Found. Audit Score: 83.3%`,
  }),
  "email-analyzer": () => ({
    tone: "success",
    output: `[EML DISSECTION ENGINE] Parsing sample_phish.eml:
  Envelope From:  security-alert@micros0ft-security-auth.com
  Sender Display: "Microsoft Office 365 Support"
  Header SPF:     SoftFail (Originating IP 194.26.29.112 not in SPF record)
  Header DKIM:    None (No cryptographic signature)
  Header DMARC:   Fail (Domain alignment mismatch detected)
  Hop Analysis:   Originated in external autonomous system AS49453 (Suspicious hosting provider)

[INDICATOR DEFANGING]
  Target link:    hxxps://micros0ft-security-auth[.]com/verify?token=d8392
  Payload file:   invoice_oct2026.pdf.exe (MIME mismatch: application/x-dosexec disguised as PDF)

[RISK VERDICT]
  Calculated Threat Score: 92/100 -> CRITICAL SPEAR-PHISHING`,
  }),
};

const EXE_ALIASES: Record<string, string> = {
  nettrace: "nettrace",
  "nettrace.exe": "nettrace",
  "nettrace.py": "nettrace",
  threatlens: "threatlens",
  "threatlens.exe": "threatlens",
  "threatln.exe": "threatlens",
  "threatlens.py": "threatlens",
  toposec: "toposec",
  "toposec.exe": "toposec",
  "toposec.py": "toposec",
  "breachmap.exe": "toposec",
  "email-analyzer": "email-analyzer",
  "email-analyzer.exe": "email-analyzer",
  "emailan.exe": "email-analyzer",
  "email_analyzer.py": "email-analyzer",
  mailsleuth: "email-analyzer",
  "mailsleuth.exe": "email-analyzer",
  "security-monitor": "security-monitor",
  "security-monitor.exe": "security-monitor",
  "secmon.exe": "security-monitor",
  "password-analyzer": "password-analyzer",
  "password-analyzer.exe": "password-analyzer",
  "passchk.exe": "password-analyzer",
};

const INCIDENT_REPORT_TEXT = `# SOC INCIDENT REPORT // INC-2026-001
Target Sample:      malware_c2_traffic.pcap
Cryptographic Hash: 4a2f8b91c... (SHA-256 Header Validated)
Identified Malware: RedLine Stealer Check-in
Mapped ATT&CK Techniques:
  - T1071.001 (Application Layer Protocol: Web Protocols)
  - T1059.001 (Command and Scripting Interpreter: PowerShell)
  - T1003 (OS Credential Dumping)
Containment Directives:
  1. Null-route remote IP 185.220.101[.]5 at border gateway.
  2. Revoke active browser session tokens for compromised workstation.
  3. Deploy tuned Suricata rule SID 2034912 to enterprise sensor pool.`;

const ALL_COMMANDS = [
  "HELP",
  "DIR",
  "CD",
  "TYPE",
  "CLS",
  "CLEAR",
  "VER",
  "ABOUT",
  "EXPERIENCE",
  "PROJECTS",
  "ARSENAL",
  "MEDIA",
  "CONTACT",
  "RESUME",
  "WHOAMI",
  "NETTRACE",
  "NETTRACE.EXE",
  "THREATLENS",
  "THREATLENS.EXE",
  "TOPOSEC",
  "TOPOSEC.EXE",
  "EMAIL-ANALYZER",
  "EMAIL-ANALYZER.EXE",
  "SECURITY-MONITOR",
  "SECURITY-MONITOR.EXE",
  "PASSWORD-ANALYZER",
  "PASSWORD-ANALYZER.EXE",
  "LS",
  "CAT",
  "STATUS",
  "MITRE",
  "MATRIX",
];

export function getAutocompleteSuggestions(rawInput: string, cwd: DosDir): string[] {
  const trimmed = rawInput.trimStart();
  if (!trimmed) return [];

  const parts = trimmed.split(/\s+/);
  const cmdUpper = parts[0].toUpperCase();

  // Completing second argument for CD or TYPE/CAT
  if (parts.length >= 2) {
    const argPrefix = parts.slice(1).join(" ").toUpperCase();
    const entries = DIRECTORY_CONTENTS[cwd] || [];
    if (cmdUpper === "CD") {
      return entries
        .filter((e) => e.kind === "DIR" && e.name.toUpperCase().startsWith(argPrefix))
        .map((e) => `${parts[0]} ${e.name}`);
    }
    if (cmdUpper === "TYPE" || cmdUpper === "CAT") {
      const files = [
        ...entries.filter((e) => e.kind !== "DIR").map((e) => e.name),
        "incident-report.md",
      ];
      return files
        .filter((f) => f.toUpperCase().startsWith(argPrefix))
        .map((f) => `${parts[0]} ${f}`);
    }
    return [];
  }

  // Completing command or file in current directory
  const entries = DIRECTORY_CONTENTS[cwd] || [];
  const dirNames = entries.map((e) => e.name);
  const candidates = Array.from(new Set([...ALL_COMMANDS, ...dirNames]));
  return candidates.filter((c) => c.toUpperCase().startsWith(cmdUpper));
}

function buildProjectPlainText(project: Project, simOutput?: string): string {
  const lines = [
    `${project.identifier} // ${project.title}`,
    `${project.subtitle}`,
    `Category: ${project.category} | Status: ${project.status}`,
    "",
    `Description: ${project.description}`,
    "",
    `The Operational Problem: ${project.problem}`,
    `Pipeline Architecture: ${project.architecture}`,
    "",
    "Key Highlights & Details:",
    ...project.keyHighlights.map((h) => `  * ${h}`),
    "",
    `CLI Syntax: $ ${project.cliCommand}`,
    `Technologies: ${project.technologies.join(", ")}`,
    `GitHub: ${project.githubUrl}`,
  ];
  if (simOutput || project.sampleOutput) {
    lines.push("", "--- Execution Output ---", simOutput || project.sampleOutput || "");
  }
  return lines.join("\n");
}

function buildWhoamiLines(): { text: string; tone?: DosLineTone }[] {
  const statsStr = PORTFOLIO_DATA.personal.quickStats.map((s) => `${s.label}: ${s.value}`).join(" | ");
  return [
    { text: "OPERATOR IDENTITY // AYUSH SINGH", tone: "bright" },
    { text: `  Name:           ${PORTFOLIO_DATA.personal.name} (@${PORTFOLIO_DATA.personal.handle})`, tone: "green" },
    { text: `  Role:           ${PORTFOLIO_DATA.personal.roleTitle}`, tone: "default" },
    { text: `  Status:         ${PORTFOLIO_DATA.personal.statusText}`, tone: "cyan" },
    { text: `  Headline:       ${PORTFOLIO_DATA.personal.headline}`, tone: "default" },
    { text: `  University:     VIT-AP University (B.Tech Computer Science, Cybersecurity Specialization 2023-2027)`, tone: "default" },
    { text: `  Experience:     Vectr (Web Developer – AppSec & API Hardening, Sept 2023 - Jan 2026)`, tone: "default" },
    { text: `  Focus Areas:    Red Teaming, Network Forensics, SOC Enrichment Automation, AI Security & Red Teaming, API Security, Cloud Security, DevSecOps`, tone: "default" },
    { text: `  Location:       ${PORTFOLIO_DATA.personal.location}`, tone: "default" },
    { text: `  Metrics:        ${statsStr}`, tone: "amber" },
  ];
}

export interface ExecuteResult {
  action: "append" | "clear";
  nextDir?: DosDir;
  openUrl?: string;
  entry?: DosEntryData;
  tone: "standard" | "success" | "alert";
  liveCards?: MediaCard[];
  liveDate?: string;
}

export function executeDosCommand(
  rawCommand: string,
  currentDir: DosDir,
  entryId: string,
  liveMedia?: { cards: MediaCard[]; lastUpdatedFormatted: string }
): ExecuteResult {
  const trimmed = rawCommand.trim();
  const promptPath = DOS_PROMPT_PATHS[currentDir];

  if (!trimmed) {
    return { action: "append", tone: "standard" };
  }

  const parts = trimmed.split(/\s+/);
  const cmdLower = parts[0].toLowerCase();
  const argRaw = parts.slice(1).join(" ").trim();
  const argLower = argRaw.toLowerCase();

  // CLS / CLEAR
  if (cmdLower === "cls" || cmdLower === "clear") {
    return { action: "clear", tone: "standard" };
  }

  // VER
  if (cmdLower === "ver") {
    const lines: { text: string; tone?: DosLineTone }[] = [
      { text: "AYUSH-DOS [Version 2026.1]", tone: "bright" },
      { text: "(C) Copyright 2026 Ayush Singh. All rights reserved.", tone: "default" },
      { text: "Original Prompt Interface // Built on Next.js Static Runtime (Cloudflare Pages)", tone: "dim" },
    ];
    return {
      action: "append",
      tone: "standard",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "text",
        tone: "standard",
        textLines: lines,
        plainText: lines.map((l) => l.text).join("\n"),
      },
    };
  }

  // HELP
  if (cmdLower === "help" || cmdLower === "/?") {
    const lines: { text: string; tone?: DosLineTone }[] = [
      { text: "AYUSH-DOS COMMAND REFERENCE:", tone: "bright" },
      { text: "  HELP              Displays this command list", tone: "default" },
      { text: "  DIR               Lists section folders & project .EXE files", tone: "default" },
      { text: "  CD <folder|..>    Changes active directory (EXPERIENCE, PROJECTS, ARSENAL...)", tone: "default" },
      { text: "  TYPE <file>       Displays contents of a .TXT or .MD file", tone: "default" },
      { text: "  CLS               Clears the console screen", tone: "default" },
      { text: "  VER               Displays AYUSH-DOS version information", tone: "default" },
      { text: "", tone: "default" },
      { text: "PORTFOLIO SECTIONS:", tone: "cyan" },
      { text: "  ABOUT             Operator bio, quick stats & credentials", tone: "green" },
      { text: "  EXPERIENCE        Work history, VIT-AP B.Tech, certs & leadership details", tone: "green" },
      { text: "  PROJECTS          All 6 cybersecurity engineering case studies", tone: "green" },
      { text: "  ARSENAL           24 offensive/defensive skills & 5 CTF platforms", tone: "green" },
      { text: "  MEDIA             Live 24h cyber threat dispatch news wire", tone: "green" },
      { text: "  CONTACT           Direct GitHub, Email & LinkedIn links", tone: "green" },
      { text: "  RESUME            Opens official curriculum vitae (/resume.pdf)", tone: "green" },
      { text: "", tone: "default" },
      { text: "SECURITY TOOL SIMULATIONS & LEGACY COMMANDS:", tone: "amber" },
      { text: "  whoami            Operator identity & focus areas", tone: "default" },
      { text: "  nettrace          Run NetTrace PCAP forensics & Suricata pipeline", tone: "default" },
      { text: "  threatlens [ioc]  Run ThreatLens IOC enrichment (try: threatlens 192.168.1.1)", tone: "default" },
      { text: "  toposec           Run TopoSec 6-rule network validation", tone: "default" },
      { text: "  email-analyzer    Run MailSleuth EML phishing header analyzer", tone: "default" },
      { text: "  ls / cat / status / mitre / matrix", tone: "default" },
    ];
    return {
      action: "append",
      tone: "standard",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "text",
        tone: "standard",
        textLines: lines,
        plainText: lines.map((l) => l.text).join("\n"),
      },
    };
  }

  // DIR
  if (cmdLower === "dir") {
    let targetDir: DosDir = currentDir;
    if (argLower) {
      const normalized = argLower.replace(/^\\+/, "").replace(/^c:\\ayush\\?/i, "").toUpperCase();
      if (normalized === "..") {
        targetDir = "ROOT";
      } else if (normalized in DIRECTORY_CONTENTS) {
        targetDir = normalized as DosDir;
      } else {
        return {
          action: "append",
          tone: "alert",
          entry: {
            id: entryId,
            promptPath,
            command: trimmed,
            kind: "error",
            tone: "alert",
            textLines: [{ text: "File not found", tone: "red" }],
            plainText: "File not found",
          },
        };
      }
    }
    const entries = DIRECTORY_CONTENTS[targetDir];
    const dirPath = DOS_PROMPT_PATHS[targetDir];
    const plainLines = [
      ` Volume in drive C is AYUSH_PORTFOLIO`,
      ` Directory of ${dirPath}`,
      "",
      ...entries.map((e) => `${e.name.padEnd(23)} ${e.sizeDisplay.padStart(8)}  ${e.dateDisplay}  ${e.description}`),
    ];
    return {
      action: "append",
      tone: "standard",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "dir",
        tone: "standard",
        dirPath,
        dirEntries: entries,
        plainText: plainLines.join("\n"),
      },
    };
  }

  // LS (legacy alias from TerminalLab.tsx)
  if (cmdLower === "ls") {
    const lsText = [
      "total 48",
      "drwxr-xr-x 4 ayush sec 4096 Oct 12 18:00 cases/",
      "drwxr-xr-x 2 ayush sec 4096 Oct 12 17:30 evidence/pcap/",
      "-rw-r--r-- 1 ayush sec 9314 Oct 12 17:27 NetTrace.py",
      "-rw-r--r-- 1 ayush sec 12753 Oct 12 17:27 ThreatLens.py",
      "-rw-r--r-- 1 ayush sec 8420 Oct 12 17:20 toposec.py",
      "-rw-r--r-- 1 ayush sec 6240 Oct 12 17:15 email_analyzer.py",
      "-rw-r--r-- 1 ayush sec 16384 Oct 12 17:00 .soc_intel_cache.db",
      "-rw-r--r-- 1 ayush sec 4120 Oct 12 16:50 incident-report.md",
    ];
    return {
      action: "append",
      tone: "standard",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "text",
        tone: "standard",
        textLines: lsText.map((t) => ({ text: t, tone: "default" })),
        plainText: lsText.join("\n"),
      },
    };
  }

  // CD
  if (cmdLower === "cd" || cmdLower.startsWith("cd\\") || cmdLower === "cd..") {
    const arg = cmdLower === "cd.." ? ".." : cmdLower.startsWith("cd\\") ? "\\" : argLower;
    if (!arg) {
      return {
        action: "append",
        tone: "standard",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "text",
          textLines: [{ text: promptPath, tone: "default" }],
          plainText: promptPath,
        },
      };
    }

    let nextDir: DosDir | null = null;
    const cleaned = arg.replace(/^c:\\ayush\\?/i, "").replace(/^\\+/, "").toUpperCase();
    if (arg === "\\" || arg === "/" || cleaned === "" || arg === "~") {
      nextDir = "ROOT";
    } else if (arg === "..") {
      nextDir = "ROOT";
    } else if (cleaned === "EXPERIENCE" || cleaned === "PROJECTS" || cleaned === "ARSENAL" || cleaned === "MEDIA" || cleaned === "CONTACT") {
      nextDir = cleaned as DosDir;
    }

    if (!nextDir) {
      return {
        action: "append",
        tone: "alert",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "error",
          tone: "alert",
          textLines: [{ text: "Invalid directory", tone: "red" }],
          plainText: "Invalid directory",
        },
      };
    }

    const entries = DIRECTORY_CONTENTS[nextDir];
    const dirPath = DOS_PROMPT_PATHS[nextDir];
    const plainLines = [
      `Directory changed to ${dirPath}`,
      ...entries.map((e) => `${e.name.padEnd(23)} ${e.sizeDisplay.padStart(8)}  ${e.description}`),
    ];

    return {
      action: "append",
      nextDir,
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "dir",
        tone: "success",
        dirPath,
        dirEntries: entries,
        plainText: plainLines.join("\n"),
      },
    };
  }

  // WHOAMI / ABOUT
  if (cmdLower === "whoami" || cmdLower === "about") {
    const lines = buildWhoamiLines();
    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "about",
        tone: "success",
        textLines: lines,
        dossierCards: cmdLower === "about" ? ABOUT_DOSSIER_CARDS : undefined,
        links: [
          { label: "GitHub Profile", url: PORTFOLIO_DATA.personal.github, external: true },
          { label: "LinkedIn Profile", url: PORTFOLIO_DATA.personal.linkedin, external: true },
          { label: `Email (${PORTFOLIO_DATA.personal.email})`, url: `mailto:${PORTFOLIO_DATA.personal.email}`, external: false },
          { label: "Official Resume (PDF)", url: PORTFOLIO_DATA.personal.resumeUrl, external: true },
        ],
        plainText: lines.map((l) => l.text).join("\n"),
      },
    };
  }

  // EXPERIENCE
  if (cmdLower === "experience" || cmdLower === "education" || cmdLower === "certs" || cmdLower === "leadership") {
    let cards = ABOUT_DOSSIER_CARDS;
    if (cmdLower === "education") cards = ABOUT_DOSSIER_CARDS.filter((c) => c.id === "edu-01");
    if (cmdLower === "certs") cards = ABOUT_DOSSIER_CARDS.filter((c) => c.id === "cert-01");
    if (cmdLower === "leadership") cards = ABOUT_DOSSIER_CARDS.filter((c) => c.id === "lead-01");

    const plainText = cards
      .map((c) =>
        [
          `${c.identifier} (${c.period})`,
          `${c.title} — ${c.subtitle}`,
          c.summary,
          ...c.highlights.map((h) => `  > ${h}`),
          ...(c.extraDetails ? [`  ${c.extraDetails.label}: ${c.extraDetails.items.join(" | ")}`] : []),
          `  Tags: ${c.tags.join(", ")}`,
        ].join("\n")
      )
      .join("\n\n");

    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "about",
        tone: "success",
        dossierCards: cards,
        plainText,
      },
    };
  }

  // TYPE or CAT
  if (cmdLower === "type" || cmdLower === "cat") {
    if (!argLower) {
      const msg = "Required parameter missing - specify a filename (e.g. TYPE ABOUT.TXT, cat incident-report.md)";
      return {
        action: "append",
        tone: "alert",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "error",
          tone: "alert",
          textLines: [{ text: msg, tone: "red" }],
          plainText: msg,
        },
      };
    }

    if (argLower.includes("incident")) {
      const lines = INCIDENT_REPORT_TEXT.split("\n").map((text) => ({
        text,
        tone: (text.startsWith("#") ? "green" : "default") as DosLineTone,
      }));
      return {
        action: "append",
        tone: "success",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "text",
          tone: "success",
          textLines: lines,
          plainText: INCIDENT_REPORT_TEXT,
        },
      };
    }

    if (argLower === "about.txt" || argLower === "readme.txt") {
      return executeDosCommand(argLower === "about.txt" ? "ABOUT" : "HELP", currentDir, entryId, liveMedia);
    }

    if (argLower === "resume.pdf") {
      return executeDosCommand("RESUME", currentDir, entryId, liveMedia);
    }

    if (argLower === "channels.txt" || argLower === "dispatch.txt") {
      return executeDosCommand(argLower === "channels.txt" ? "CONTACT" : "MEDIA", currentDir, entryId, liveMedia);
    }

    const dossierMatch = ABOUT_DOSSIER_CARDS.find((c) => c.fileName.toLowerCase() === argLower);
    if (dossierMatch) {
      const plainText = [
        `${dossierMatch.identifier} // ${dossierMatch.title}`,
        dossierMatch.subtitle,
        dossierMatch.summary,
        ...dossierMatch.highlights,
      ].join("\n");
      return {
        action: "append",
        tone: "success",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "about",
          tone: "success",
          dossierCards: [dossierMatch],
          plainText,
        },
      };
    }

    const skillMatch = PORTFOLIO_DATA.skills.find((s) => `${s.code.toLowerCase()}.txt` === argLower);
    if (skillMatch) {
      const lines: { text: string; tone?: DosLineTone }[] = [
        { text: `[${skillMatch.code}] ${skillMatch.title}`, tone: "bright" },
        { text: skillMatch.description, tone: "cyan" },
        { text: "", tone: "default" },
        ...skillMatch.skills.map((sk) => ({
          text: `  - ${sk.name} [${sk.level}]: ${sk.context}`,
          tone: "default" as DosLineTone,
        })),
      ];
      return {
        action: "append",
        tone: "success",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "text",
          tone: "success",
          textLines: lines,
          plainText: lines.map((l) => l.text).join("\n"),
        },
      };
    }

    if (argLower === "ctf-labs.txt") {
      const lines: { text: string; tone?: DosLineTone }[] = [
        { text: "CTF PLATFORMS, WARGAMES & HANDS-ON SECURITY LABS", tone: "bright" },
        ...PORTFOLIO_DATA.ctfPlatforms.map((c) => ({
          text: `  - ${c.platform} (${c.type}): ${c.scope}`,
          tone: "green" as DosLineTone,
        })),
      ];
      return {
        action: "append",
        tone: "success",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "text",
          tone: "success",
          textLines: lines,
          plainText: lines.map((l) => l.text).join("\n"),
        },
      };
    }

    return {
      action: "append",
      tone: "alert",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "error",
        tone: "alert",
        textLines: [{ text: `File not found - ${argRaw}`, tone: "red" }],
        plainText: `File not found - ${argRaw}`,
      },
    };
  }

  // PROJECTS LIST
  if (cmdLower === "projects") {
    const plainText = PORTFOLIO_DATA.projects
      .map((p) => `${p.identifier} | ${p.title} - ${p.subtitle}\n  ${p.githubUrl}`)
      .join("\n\n");
    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "projects-list",
        tone: "success",
        plainText,
      },
    };
  }

  // PROJECT EXECUTION (.EXE or command name)
  if (cmdLower in EXE_ALIASES) {
    const projectId = EXE_ALIASES[cmdLower];
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (project) {
      const simFn = SIMULATION_OUTPUTS[projectId];
      const sim = simFn ? simFn(argRaw) : undefined;
      return {
        action: "append",
        tone: sim ? sim.tone : "success",
        entry: {
          id: entryId,
          promptPath,
          command: trimmed,
          kind: "project-run",
          tone: sim ? sim.tone : "success",
          project,
          simulationOutput: sim?.output,
          pipelineSteps: PROJECT_PIPELINES[project.id],
          plainText: buildProjectPlainText(project, sim?.output),
        },
      };
    }
  }

  // ARSENAL
  if (cmdLower === "arsenal") {
    const plainLines: string[] = ["OFFENSIVE & DEFENSIVE TOOLING MATRIX:"];
    PORTFOLIO_DATA.skills.forEach((cat) => {
      plainLines.push(`\n[${cat.code}] ${cat.title} — ${cat.description}`);
      cat.skills.forEach((s) => plainLines.push(`  * ${s.name} (${s.level}): ${s.context}`));
    });
    plainLines.push("\nCTF PLATFORMS & LAB WARGAMES:");
    PORTFOLIO_DATA.ctfPlatforms.forEach((c) => plainLines.push(`  * ${c.platform} [${c.type}] — ${c.scope}`));

    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "arsenal",
        tone: "success",
        plainText: plainLines.join("\n"),
      },
    };
  }

  // MEDIA
  if (cmdLower === "media" || cmdLower === "newswire" || cmdLower === "news") {
    const daily = liveMedia && liveMedia.cards.length > 0 ? liveMedia : getDailyMediaNews();
    const plainText = [
      `LIVE CYBER THREAT DISPATCH (${daily.lastUpdatedFormatted})`,
      ...daily.cards.map((c) => `[${c.badges.join(" / ")}] ${c.title}\n  ${c.summary}\n  ${c.url}`),
    ].join("\n\n");

    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "media",
        tone: "success",
        mediaCards: daily.cards,
        mediaDate: daily.lastUpdatedFormatted,
        plainText,
      },
    };
  }

  // CONTACT
  if (cmdLower === "contact") {
    const plainText = [
      "INITIATE CONTACT & TRANSMISSION CHANNELS:",
      `  GitHub:   ${PORTFOLIO_DATA.personal.github}`,
      `  Email:    ${PORTFOLIO_DATA.personal.email}`,
      `  LinkedIn: ${PORTFOLIO_DATA.personal.linkedin}`,
      "  Status:   Open for Cybersecurity Internships, Red Team & SOC Analyst Roles",
    ].join("\n");

    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "contact",
        tone: "success",
        plainText,
      },
    };
  }

  // RESUME
  if (cmdLower === "resume" || cmdLower === "resume.pdf") {
    const plainText = `Opening Official Resume: ${PORTFOLIO_DATA.personal.resumeUrl} (168 KB PDF)`;
    return {
      action: "append",
      openUrl: PORTFOLIO_DATA.personal.resumeUrl,
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "resume",
        tone: "success",
        links: [
          { label: "Open / Download RESUME.PDF", url: PORTFOLIO_DATA.personal.resumeUrl, external: true },
        ],
        plainText,
      },
    };
  }

  // STATUS
  if (cmdLower === "status") {
    const lines: { text: string; tone?: DosLineTone }[] = [
      { text: "WORKBENCH DIAGNOSTICS & TELEMETRY:", tone: "bright" },
      { text: "  Workstation:        Linux (Debian-based x86_64) | Kernel: 6.8.0-generic", tone: "default" },
      { text: "  ThreatLens Engine:  ONLINE (SQLite TTL Cache: 1,420 entries active)", tone: "green" },
      { text: "  NetTrace Sensor:    READY (Suricata eve.json pipe active)", tone: "green" },
      { text: "  TopoSec Engine:     ACTIVE (6 Rules Enforcing Perimeter DMZ Segregation)", tone: "cyan" },
      { text: "  Defensive Posture:  OPTIMAL (RFC 1918 Guardrails Enforced)", tone: "green" },
    ];
    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "text",
        tone: "success",
        textLines: lines,
        plainText: lines.map((l) => l.text).join("\n"),
      },
    };
  }

  // MITRE
  if (cmdLower === "mitre") {
    const lines: { text: string; tone?: DosLineTone }[] = [
      { text: "MITRE ATT&CK ENTERPRISE LAB COVERAGE:", tone: "bright" },
      { text: "  [TA0001 Initial Access]        -> T1566 Phishing (.eml parsing in Email-Analyzer)", tone: "green" },
      { text: "  [TA0006 Credential Access]     -> T1003 Credential Dumping (Lab testing with Sysmon)", tone: "green" },
      { text: "  [TA0007 Discovery]             -> T1046 Network Service Discovery (Nmap & TopoSec)", tone: "cyan" },
      { text: "  [TA0011 Command & Control]     -> T1071 Application Layer Protocol (NetTrace PCAP)", tone: "amber" },
    ];
    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "text",
        tone: "success",
        textLines: lines,
        plainText: lines.map((l) => l.text).join("\n"),
      },
    };
  }

  // MATRIX
  if (cmdLower === "matrix") {
    const lines: { text: string; tone?: DosLineTone }[] = [
      {
        text: "01000001 01011001 01010101 01010011 01001000 00100000 01010011 01001001 01001110 01000111 01001000",
        tone: "green",
      },
      { text: "[PHOSPHOR STREAM ACTIVE]", tone: "bright" },
      { text: '  "There is no spoon." — Dissecting adversarial abstractions down to raw packets.', tone: "default" },
      { text: "  Defense-in-depth decoded. Ready for operational triage.", tone: "cyan" },
    ];
    return {
      action: "append",
      tone: "success",
      entry: {
        id: entryId,
        promptPath,
        command: trimmed,
        kind: "text",
        tone: "success",
        textLines: lines,
        plainText: lines.map((l) => l.text).join("\n"),
      },
    };
  }

  // Unknown command -> authentic MS-DOS error
  return {
    action: "append",
    tone: "alert",
    entry: {
      id: entryId,
      promptPath,
      command: trimmed,
      kind: "error",
      tone: "alert",
      textLines: [{ text: "Bad command or file name", tone: "red" }],
      plainText: "Bad command or file name",
    },
  };
}
