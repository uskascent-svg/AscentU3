export const email = 'uskascent@gmail.com';
export const profileSignals = [
  {
    id: 'github',
    name: 'GitHub',
    label: 'PUBLIC SOURCE / PROJECT TRAIL',
    signal: 'SOURCE + SYSTEMS',
    description: 'Browse the public repositories behind ASCENT SAFETY, SOC-IO, AscentIntegrity and this portfolio.',
    href: 'https://github.com/uskascent-svg',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    label: 'PROFESSIONAL NETWORK',
    signal: 'CONNECT + COLLABORATE',
    description: 'Connect for cybersecurity internships, entry-level opportunities and project conversations.',
    href: 'https://www.linkedin.com/in/utkarsh-khairnar-7a467237/',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    label: 'PROBLEM SOLVING / PRACTICE',
    signal: 'OPEN PROFILE',
    description: 'Open the public problem-solving profile for the current practice history and profile state.',
    href: 'https://leetcode.com/u/AscentU3/',
  },
] as const;
export type Milestone = { label: string; state: 'Implemented' | 'In progress' | 'Planned'; detail: string };
export type PortfolioProject = {
  id: string; name: string; domain: string; description: string; status: string; problem: string; approach: string;
  overview: string; architecture: string; progress: string[]; next: string[];
  implemented: string[]; planned: string[]; milestones: Milestone[];
  links: { label: string; href: string }[];
};
export const projects: PortfolioProject[] = [
  {
    id: 'ascent-safety',
    name: 'ASCENT SAFETY',
    domain: 'Cybersecurity / Security analytics',
    description: 'Cybersecurity monitoring and threat analysis platform',
    status: 'Active development',
    problem: 'Security signals are fragmented across endpoints, networks, and user-facing attack surfaces, making investigation and prioritisation harder.',
    approach: 'A modular security platform brings threat analysis, phishing review, endpoint and network visibility, and security reporting into one operator-focused interface.',
    overview: 'ASCENT SAFETY is the flagship cybersecurity platform in the ASCENT U3 portfolio. It is being developed as a practical security lab and monitoring workspace, with an emphasis on explainable analysis and operational visibility. Development status is shown honestly; this is not presented as a fully production-hardened SOC.',
    architecture: 'Next.js / React / TypeScript frontend → Python FastAPI services → PostgreSQL with SQLAlchemy and Alembic. The repository also contains security-analysis routes and dashboard interfaces. Deployment and service health require ongoing validation.',
    implemented: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'React', 'Next.js', 'TypeScript'],
    planned: ['Validated event ingestion', 'CloudTrail / GuardDuty integration', 'IAM posture monitoring', 'Production alert correlation', 'Verified deployment health'],
    progress: [
      'Project includes overview, reports, threat analysis, network, endpoint, sensor, phishing and legal-facing areas.',
      'Backend API and database foundations are documented in the project architecture.',
      'Security detection content and integrations are being developed; draft rules are not represented as active detections.',
      'Cloud security integrations and end-to-end operational validation remain outstanding.'
    ],
    next: [
      'Complete and test reliable event ingestion and normalisation.',
      'Integrate AWS CloudTrail, GuardDuty and IAM security signals.',
      'Validate alert correlation, reporting workflows and deployment health before claiming production readiness.'
    ],
    milestones: [
      { label: 'Core application and dashboard structure', state: 'Implemented', detail: 'Frontend areas and FastAPI service foundations are present in the project.' },
      { label: 'Threat and security analysis workflows', state: 'In progress', detail: 'Analysis areas exist; detection coverage and operational behaviour need continued verification.' },
      { label: 'Cloud security integrations', state: 'Planned', detail: 'CloudTrail, GuardDuty, IAM monitoring and cloud posture checks are not yet claimed as complete.' },
      { label: 'Production validation', state: 'Planned', detail: 'End-to-end ingestion, alerting, service health and deployment need verification.' }
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/Ascent-Safety-' },
      { label: 'Project deployment', href: 'https://ascent-safety-web.onrender.com' }
    ]
  },
  {
    id: 'soc-io',
    name: 'SOC-IO',
    domain: 'Security operations / Event analysis',
    description: 'Security event analysis and investigation toolkit',
    status: 'Experimental toolkit',
    problem: 'Raw security events are difficult to inspect consistently when formats, fields and context vary between sources.',
    approach: 'A lightweight Python toolkit processes structured security events with rule-based analysis and a local SQLite-backed workflow.',
    overview: 'SOC-IO is an experimental security event analysis toolkit focused on structured event processing. It is a portfolio lab for exploring normalisation, rule-driven analysis and investigation workflows rather than a claim of a complete enterprise SIEM.',
    architecture: 'Python event-processing modules → structured JSON / JSONL inputs → rule-based analysis → SQLite persistence for local investigation and review.',
    implemented: ['Python', 'SQLite', 'JSON', 'JSONL'],
    planned: ['Broader event schemas', 'Detection rule validation', 'Alert correlation', 'SIEM data-source connectors'],
    progress: [
      'Repository foundation focuses on structured security-event processing.',
      'JSON and JSONL are used for event data representation.',
      'Rule-based processing and SQLite provide the initial local analysis workflow.',
      'Broader integrations and production-scale correlation are not claimed as complete.'
    ],
    next: [
      'Expand and validate event normalisation across representative sources.',
      'Add repeatable detection tests and transparent rule documentation.',
      'Explore alert correlation and integrations with external telemetry sources.'
    ],
    milestones: [
      { label: 'Structured event processing foundation', state: 'Implemented', detail: 'Python, JSON / JSONL and SQLite form the documented foundation.' },
      { label: 'Detection coverage and test validation', state: 'In progress', detail: 'Rule coverage and expected behaviour need ongoing validation.' },
      { label: 'External SIEM and telemetry integrations', state: 'Planned', detail: 'Connectors and production-scale ingestion are future work.' }
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/uskascent-svg/soc-io' }]
  },
  {
    id: 'ascent-integrity',
    name: 'ASCENTINTEGRITY',
    domain: 'Evidence integrity / Cybersecurity',
    description: 'Evidence-integrity workflow for secure intake, SHA-256 verification, audit records and optional blockchain anchoring',
    status: 'Development scaffold',
    problem: 'Evidence workflows need a verifiable record of file bytes, versions and audit activity without confusing integrity with factual truth.',
    approach: 'A React/Vite dashboard and FastAPI API combine SHA-256 intake and re-verification, PostgreSQL/Alembic records, audit events and optional EVM digest anchoring.',
    overview: 'ASCENTINTEGRITY is a development scaffold for evidence intake and integrity verification. It focuses on recording file digests, versions and audit events; it does not by itself prove facts, authorship, admissibility or an unbroken forensic chain of custody.',
    architecture: 'React / TypeScript / Vite dashboard → Python FastAPI API → PostgreSQL with SQLAlchemy and Alembic. Optional Solidity EvidenceAnchor and Web3 JSON-RPC integration can anchor a digest on an EVM-compatible network.',
    implemented: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic', 'Solidity', 'Web3'],
    planned: ['Tenant isolation and authorization hardening', 'Private immutable object storage', 'Upload scanning and isolated parsing', 'Key rotation and managed secrets', 'Custody transfer workflows'],
    progress: [
      'Secure intake, SHA-256 verification, version records and audit events are documented as core workflows.',
      'The dashboard, API, database migrations and optional EVM anchoring form the current development foundation.',
      'The repository explicitly documents authorization, storage, scanning and operational hardening gaps.',
      'It is not presented as a production-ready forensic platform or a substitute for legal and investigative process.'
    ],
    next: [
      'Harden tenant isolation, authorization, secret handling and immutable storage boundaries.',
      'Add upload scanning, isolated parsing, rate limiting and key-rotation workflows.',
      'Exercise verification, audit and optional chain-confirmation paths with repeatable security tests.'
    ],
    milestones: [
      { label: 'Evidence intake and digest verification foundation', state: 'Implemented', detail: 'React, FastAPI, database records and SHA-256 verification form the documented foundation.' },
      { label: 'Audit records and optional chain anchoring', state: 'In progress', detail: 'Audit events and optional EVM digest anchoring are part of the development workflow and need continued validation.' },
      { label: 'Authorization and storage hardening', state: 'Planned', detail: 'Tenant isolation, managed secrets, private immutable storage and upload scanning remain outstanding.' },
      { label: 'Production and forensic review', state: 'Planned', detail: 'Operational, security and evidentiary assumptions require review before any production claim.' }
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/uskascent-svg/AscentIntegrity' }]
  },
  {
    id: 'stegosafety',
    name: 'ASCENT STEGOSAFETY',
    domain: 'Applied cryptography / Information security',
    description: 'Secure image-based message protection — research and development',
    status: 'Research & development',
    problem: 'Sensitive information shared through ordinary files can expose its presence as well as its contents.',
    approach: 'The concept combines image steganography with authenticated encryption and password-based key derivation to protect message confidentiality and integrity.',
    overview: 'ASCENT STEGOSAFETY is an R&D concept exploring secure information embedding in images. It is included as a research direction, not a finished or independently security-audited application.',
    architecture: 'Proposed pipeline: image input → authenticated encryption → steganographic embedding → extraction → authenticated decryption. Candidate technologies include PNG least-significant-bit encoding, XChaCha20-Poly1305, Argon2id, X25519 and Ed25519; implementation and security review are still required.',
    implemented: [],
    planned: ['PNG LSB embedding and extraction', 'XChaCha20-Poly1305', 'Argon2id key derivation', 'X25519 key exchange', 'Ed25519 signatures', 'Security and robustness testing'],
    progress: [
      'Concept and security-oriented technology direction have been outlined.',
      'No completed implementation or verified cryptographic workflow is claimed.',
      'A safe design must authenticate encrypted payloads and validate image capacity and corruption handling.'
    ],
    next: [
      'Define a threat model and file-format constraints.',
      'Build a minimal encrypted PNG embedding and extraction prototype.',
      'Test tamper detection, payload limits, metadata leakage and image transformations.'
    ],
    milestones: [
      { label: 'Concept and architecture direction', state: 'In progress', detail: 'The intended secure image-message workflow and candidate primitives have been identified.' },
      { label: 'Working prototype', state: 'Planned', detail: 'Embedding, extraction and authenticated decryption still need implementation.' },
      { label: 'Security and robustness testing', state: 'Planned', detail: 'Cryptographic handling, image transformations and failure cases need testing and review.' }
    ],
    links: []
  }
];

export const stackGroups = [
  { name: 'CYBERSECURITY/', skills: ['Wazuh', 'SOC operations', 'Threat detection', 'Vulnerability assessment', 'Security analytics'] },
  { name: 'NETWORKING/', skills: ['Network security', 'DNS', 'TCP/IP', 'OSI model', 'TLS / HTTPS', 'VPN'] },
  { name: 'DEVELOPMENT/', skills: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'Flask'] },
  { name: 'BACKEND & DATA/', skills: ['SQLAlchemy', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQLite', 'Redis'] },
  { name: 'CLOUD & INFRA/', skills: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Linux', 'Bash', 'Terraform'] },
  { name: 'DEVOPS & TOOLS/', skills: ['Git', 'GitHub', 'GitHub Actions', 'CI / CD', 'pytest', 'VS Code'] },
  { name: 'AI & VISION/', skills: ['YOLO', 'PyTorch', 'Google ADK'] },
  { name: 'SECURITY LABS/', skills: ['Kali Linux', 'Wazuh', 'SOC workflows'] }
];

export const terminalCommands = ['help', 'whoami', 'status', 'projects', 'skills', 'career', 'contact', 'clear', 'reset'] as const;
export type TerminalResult = { action: 'output' | 'clear' | 'reset'; lines: string[] };
export function runTerminalCommand(input: string): TerminalResult {
  const command = input.trim().toLowerCase();
  if (!command) return { action: 'output', lines: [] };
  if (command === 'clear' || command === 'reset') return { action: command, lines: [] };
  const outputs: Record<string, string[]> = {
    help: ['Available commands:', terminalCommands.join(' · ')],
    whoami: ['Utkarsh Khairnar', 'Information Technology Engineering Student | Cybersecurity', 'Nashik, Maharashtra, India', 'Detect. Prevent. Protect.'],
    status: ['IT Engineering student at MET BKC IOE, Nashik.', 'Focused on cybersecurity, cloud systems and AI-assisted defense.', ...projects.map(project => `${project.name}: ${project.status}.`), 'Project status is described conservatively; planned work is not presented as shipped.'],
    projects: projects.map(project => `${project.name} — ${project.status}`),
    skills: stackGroups.map(group => `${group.name}   ${group.skills.join(', ')}`),
    career: ['Education: IT Engineering at MET BKC IOE, Nashik.', 'Direction: cybersecurity, cloud systems, and AI-assisted defense.', 'Open to internships and collaborations; no employment history listed.'],
    contact: [email, 'GitHub: https://github.com/uskascent-svg', 'LinkedIn: https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/'],
  };
  return { action: 'output', lines: outputs[command] ?? ['Unknown command. Use help for the available profile commands.'] };
}

export function validateContact(name: string, sender: string, message: string) {
  return {
    name: name.trim() ? '' : 'Please enter your name.',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender.trim()) ? '' : 'Please enter a valid email address.',
    message: message.trim() ? '' : 'Please enter a message.',
  };
}
export function contactDraft(name: string, sender: string, message: string) {
  return `mailto:${email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name.trim()}`)}&body=${encodeURIComponent(`Hi Utkarsh,\n\n${message.trim()}\n\n${name.trim()}\n${sender.trim()}`)}`;
}
