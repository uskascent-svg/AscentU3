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
    href: 'https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/',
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
  evidence?: string[]; validation?: string[]; limitations?: string[];
};
export const projects: PortfolioProject[] = [
  {
    id: 'ascent-safety',
    name: 'ASCENT SAFETY',
    domain: 'Cybersecurity / Security analytics',
    description: 'A security monitoring and analysis workspace for investigating threats across network, endpoint and user-facing attack surfaces.',
    status: 'Cybersecurity platform',
    overview: 'ASCENT SAFETY is a modular cybersecurity platform designed around a central security operations workspace. It brings together threat analysis, network and endpoint visibility, phishing review, sensor views and security reporting to help organise investigation and understand security signals.',
    problem: 'Security information is often spread across separate tools and data sources. This makes it harder to build a unified view of activity, review suspicious behaviour and communicate findings clearly.',
    approach: 'The platform combines focused analysis areas in one operator-oriented interface. Its application structure separates the web dashboard, API services and relational data layer, providing a foundation for security workflows and investigation.',
    architecture: 'Next.js and React with TypeScript provide the web interface. Python FastAPI exposes backend services, while PostgreSQL stores application data through SQLAlchemy models and Alembic migrations.',
    implemented: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
    evidence: ["Threat Analyzer supports explainable analysis of messages, URL strings and supported files, with indicator extraction, content-hash records and owner-scoped history.","Backend responsibilities are separated across authentication, authorization, analysis services, event ingestion, reporting and PostgreSQL persistence.","Report workflows include assignment, triage, resolution, reopening, false-positive marking and restricted internal notes.","The threat globe displays eligible event records with valid coordinates; empty data remains empty rather than being fabricated."],
    validation: ["Repository documents backend pytest and Ruff checks, plus frontend typecheck, lint, test and production-build commands.","Documented validation areas include authorization boundaries, cross-user isolation, parser failures, ingestion validation, model artifact verification and migration compatibility.","Operational metrics are intended to come from persisted records and authorized integration responses, not placeholder activity."],
    limitations: ["Not a universal packet-capture platform, automatic endpoint protection product or automatic blocking system.","Endpoint and network visibility depends on separately deployed and configured telemetry sources.","No bundled production-trained neural model or guaranteed detection-accuracy claim; model use requires trusted artifacts and independent evaluation.","Production readiness still depends on staging validation, real integrations, secure deployment configuration and recovery testing."],
    planned: [], progress: [], next: [], milestones: [],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/Ascent-Safety-' },
      { label: 'Project deployment', href: 'https://ascent-safety-web.onrender.com' }
    ]
  },
  {
    id: 'stegosafety',
    name: 'ASCENT STEGOSAFETY',
    domain: 'Applied cryptography / Information security',
    description: 'A browser-based encrypted steganography application that conceals text and files inside PNG images.',
    status: 'Encrypted steganography application',
    overview: 'ASCENT StegoSafety combines authenticated encryption with image steganography. It lets a user conceal text, a single file or a multi-file bundle inside a PNG image, then recover the protected content using the same passphrase and the exact encrypted PNG produced by the application.',
    problem: 'Encryption protects the contents of a message, but does not conceal the presence of the encrypted data. Steganography adds a concealment layer by embedding the encrypted payload within image pixels.',
    approach: 'The browser derives a cryptographic key from one passphrase using Argon2id, encrypts the payload with XChaCha20-Poly1305, and embeds the authenticated data in RGB pixel least-significant bits. Extraction reverses the process and verifies the encrypted payload before returning the content.',
    architecture: 'PNG carrier image → Argon2id key derivation → XChaCha20-Poly1305 authenticated encryption → versioned payload envelope → RGB LSB embedding. Extraction reads the envelope from the PNG and performs authentication and decryption locally in the browser.',
    implemented: ['JavaScript', 'HTML', 'CSS', 'PNG LSB steganography', 'Argon2id', 'XChaCha20-Poly1305', 'libsodium', 'JSZip', 'Playwright', 'pytest'],
    evidence: ["Browser workflow supports encrypted text, single-file payloads and multi-file ZIP bundles embedded in PNG carriers.","Browser derives keys with Argon2id and protects payloads using XChaCha20-Poly1305 authenticated encryption before RGB LSB embedding.","Image, passphrase and secret payload are processed locally in the browser and are not submitted to an ASCENT API.","A versioned envelope authenticates its header as AEAD additional data, allowing extraction to reject invalid or tampered payloads."],
    validation: ["Documented browser end-to-end tests cover extraction after reload, byte-for-byte file recovery and multi-file ZIP recovery.","Regression cases include wrong-passphrase rejection, tampered-payload authentication failure and browser/Python format compatibility.","Network checks verify the browser does not POST the image, password or payload to an ASCENT API; README links successful extraction regression runs 47 and 48."],
    limitations: ["Browser app supports opaque PNG carriers; documented limits are 15 MiB / 20 megapixels and an 8 MiB payload ceiling.","The exact downloaded PNG must be preserved; resizing, recompression, JPEG conversion or social-platform processing can destroy the payload.","LSB steganography can be detected through forensic analysis and does not make data invisible.","No formal independent cryptographic or steganographic audit has been completed; cross-device Android validation remains in progress."],
    planned: [], progress: [], next: [], milestones: [],
    links: [
      { label: 'Live web app', href: 'https://ascent-stegosafety.onrender.com' },
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/StegoSafety' }
    ]
  },
  {
    id: 'soc-io',
    name: 'SOC-IO',
    domain: 'Security operations / Detection engineering',
    description: 'An offline-first security-event triage toolkit that parses JSONL telemetry, applies transparent rules and produces investigation reports.',
    status: 'Experimental security operations toolkit',
    overview: 'SOC-IO is a focused learning and lab-validation project for security-event triage. It accepts normalized event records, runs deterministic detection rules, optionally collects local Sysmon events on Windows, and produces structured reports.',
    problem: 'Raw endpoint and system events are difficult to review consistently by hand. An inspectable triage pipeline demonstrates how event normalization, rule evaluation, alert output and repeatable regression checks fit together.',
    approach: 'The CLI reads JSONL events, normalizes and evaluates them with transparent deterministic rules, then can persist run metadata, event and alert JSON in a versioned SQLite store. An optional read-only Sysmon collector is available for authorized Windows lab use.',
    architecture: 'JSONL / optional Windows Sysmon → event normalization → deterministic rule engine → CLI report → optional SQLite persistence and local JSON dashboard. A separate synthetic evaluation fixture provides a reproducible regression baseline.',
    implemented: ['Python', 'JSONL', 'SQLite', 'Sysmon collection', 'Deterministic rules', 'CLI', 'HTML dashboard', 'unittest'],
    evidence: [
      'Repository includes a Python event engine, CLI, optional Windows Sysmon collector, SQLite persistence module and static dashboard.',
      'CLI accepts normalized JSONL input and can emit JSON reports or persist analysis runs to a versioned SQLite database.',
      'SQLite persistence records analysis-run metadata, event and alert JSON, and a local audit record using transactions.',
      'Includes a labeled synthetic rule-case fixture and a separate evaluation command for reproducible regression reports.'
    ],
    validation: [
      'README documents unittest discovery, Python compile checks and execution of the synthetic evaluation harness.',
      'Dashboard loads a CLI-generated JSON report locally and makes no network requests.',
      'Sysmon collection is opt-in and read-only; documented validation compares collected records with Event Viewer on an authorized lab host.'
    ],
    limitations: [
      'Experimental prototype, not a production SIEM or SOC platform.',
      'Synthetic evaluation data is a regression baseline only and does not establish real-world detection accuracy.',
      'No production authentication, OIDC, multi-user case management or validated tenant isolation.',
      'Local SQLite audit triggers do not protect against a local administrator replacing the database file.'
    ],
    planned: [], progress: [], next: [], milestones: [],
    links: [{ label: 'GitHub repository', href: 'https://github.com/uskascent-svg/soc-io' }]
  },
  {
    id: 'ascent-integrity',
    name: 'ASCENT INTEGRITY',
    domain: 'Digital forensics / Evidence integrity',
    description: 'An evidence-integrity platform for file hashing, custody transfers, tamper-evident audit trails and independently verifiable checkpoints.',
    status: 'Development scaffold',
    overview: 'ASCENT Integrity explores how digital evidence can be registered, verified and transferred with a traceable custody history. It combines SHA-256 file digests, version records, custody workflows, signed checkpoints and optional blockchain digest anchoring.',
    problem: 'Digital evidence can lose trust when files are changed, custody hand-offs are unclear or audit records can be silently rewritten. A useful integrity workflow must make byte-level verification and custody history inspectable without claiming that a hash proves the truth of the evidence itself.',
    approach: 'The platform calculates a SHA-256 digest at intake, re-hashes stored files during verification and records custody events in a sequence- and hash-linked journal. Transfer requests require recipient acceptance. Signed checkpoint exports can be independently checked using a separately trusted Ed25519 public key.',
    architecture: 'React + TypeScript + Vite dashboard → FastAPI REST API → PostgreSQL / Alembic. Evidence files are hashed at intake and re-hashed during verification. Custody events form a hash-linked journal; Ed25519-signed exports can be verified offline. Optional Web3 integration records digests on an EVM contract.',
    implemented: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'SHA-256', 'Ed25519', 'Web3', 'Solidity', 'AWS S3 Object Lock'],
    evidence: [
      'Evidence intake calculates a SHA-256 digest; verification re-hashes the stored bytes and compares them with the recorded intake digest.',
      'Custody transfers are requested by the current custodian and only change ownership after the designated active recipient accepts; declines leave custody unchanged.',
      'A per-evidence custody journal records sequenced events with canonical serialization and SHA-256 hash links; a verification endpoint recomputes the chain.',
      'Custody checkpoint exports are Ed25519-signed and include a key identifier and public key for discovery; offline verification checks the signature, pinned key identity, event sequence, hash links and manifest head.',
      'Optional EVM anchoring submits a digest, waits for a transaction receipt and reads the contract back; certificate issuance is gated on matching stored bytes and configured chain confirmation.',
      'Scheduled S3 Object Lock COMPLIANCE retention and a separate retained-checkpoint verification job are implemented as backend commands; the target AWS resources and operational schedule still require deployment configuration.'
    ],
    validation: [
      'Repository CI includes backend, frontend and smart-contract checks; the README documents backend pytest and contract test commands.',
      'The offline checkpoint verifier checks Ed25519 signatures, trusted public-key identity, event ordering, previous-hash links, event hashes and the manifest head hash.',
      'Verification and certificate workflows are designed to remain incomplete when blockchain configuration, chain read-back or digest checks are unavailable or mismatched.'
    ],
    limitations: [
      'The repository explicitly describes this as a development scaffold, not a production-ready forensic platform.',
      'Development registration and secrets must be replaced with production identity controls, managed secrets, MFA/OIDC and key rotation.',
      'Current evidence access is an initial custodian-scoped boundary; case-level team membership, delegated roles and complete multi-tenant authorization are not implemented.',
      'Local filesystem storage is not immutable. S3 Object Lock bucket, workload identity, trusted-key distribution, scheduler, alerting and independent recovery testing still require target-account configuration and acceptance testing.',
      'File scanning, isolated parser workers, rate limiting, managed signing-key lifecycle and multi-party custody approval remain future work.',
      'A matching hash proves byte-level consistency with a recorded digest; it does not prove factual truth, authorship, lawful collection or legal admissibility. Blockchain anchoring does not change those limits.'
    ],
    planned: [], progress: [], next: [], milestones: [],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/AscentIntegrity' }
    ]
  },
  {
    id: 'e-cycle',
    name: 'E-CYCLE',
    domain: 'Sustainability / Full-stack development',
    description: 'An e-waste management platform connecting device submissions, collection operations, recycling partners and processing records.',
    status: 'Full-stack platform',
    overview: 'E-Cycle is a full-stack e-waste collection and circular-economy platform. It supports the journey from device submission and pickup scheduling to distributor coordination, facility intake, processing records, QR-based tracking and certificate verification.',
    problem: 'Electronic waste collection involves multiple participants and hand-offs. Without a shared workflow, users have limited visibility into collection progress while operations teams need a consistent way to coordinate pickups, distributors and facilities.',
    approach: 'The application provides user, administrator, distributor and facility workflows backed by a Flask JSON API. Operational actions are validated on the server, with role-aware access, status history and audit records for sensitive steps.',
    architecture: 'HTML / CSS / JavaScript frontend → Flask JSON REST API → SQLite persistence. Server-side sessions and role checks protect operational endpoints; optional Gemini assistance is configured through a server-side environment secret.',
    implemented: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS', 'SQLite', 'REST APIs', 'Role-based access', 'QR tracking', 'Unittest'],
    evidence: [
      'Device-submission and tracking workflows connect user requests with pickup scheduling, distributor assignments and facility processing records.',
      'Role-aware admin workflows cover user and operations management, distributor verification, capacity-aware assignments, reports and audit-log review.',
      'QR tracking and certificate workflows provide public-safe status lookup and token-based certificate verification; certificates are platform-issued records, not statutory approvals.',
      'The optional Gemini assistant uses a server-side API integration; its key is configured as an environment secret rather than embedded in browser code.',
      'A separate admin demo mode uses clearly labelled fictional records in dedicated demo tables rather than mixing them with live workflow data.'
    ],
    validation: [
      'Repository README documents a backend regression suite of 42 tests covering authentication, authorization, status transitions, assignments, certificates, QR verification, security controls, migrations and health checks.',
      'The health endpoint checks API and database connectivity; malformed requests, security headers and sensitive state-changing requests have dedicated checks.',
      'Forecasts are explicitly labelled estimates, and demo map markers and sample certificates are labelled as demonstration data.'
    ],
    limitations: [
      'The current application remains Flask with SQLite; it has not been migrated to PostgreSQL or Supabase.',
      'A free Render deployment with ephemeral SQLite storage is not suitable for durable production records across redeploys.',
      'Private object storage, durable managed database backups, email verification, password recovery and production-grade distributed rate limiting remain future work.',
      'Processing certificates are E-Cycle-issued platform records and must not be represented as government-approved or statutory environmental certificates.',
      'The project is an educational platform and has not undergone an independent production security audit.'
    ],
    planned: [], progress: [], next: [], milestones: [],
    links: [
      { label: 'Live application', href: 'https://e-cycle-xyv5.onrender.com/register.html' },
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/E-cycle' }
    ]
  }
];

export const stackGroups = [
  { name: 'PROGRAMMING & DEVELOPMENT/', skills: ['Python', 'C++', 'C', 'Java', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'] },
  { name: 'OPERATING SYSTEMS & NETWORKING/', skills: ['Linux', 'Ubuntu', 'Kali Linux', 'TCP/IP', 'DNS', 'SSH', 'HTTP/HTTPS', 'Windows Server'] },
  { name: 'CYBERSECURITY/', skills: ['Wazuh', 'SIEM', 'Nmap', 'Wireshark', 'OWASP Top 10', 'MITRE ATT&CK', 'Cryptography', 'Threat Detection'] },
  { name: 'CLOUD & DEVOPS/', skills: ['AWS', 'Docker', 'Git', 'GitHub', 'Cloudflare', 'GitHub Actions', 'Render'] },
  { name: 'BACKEND & DATABASES/', skills: ['FastAPI', 'Flask', 'PostgreSQL', 'MySQL', 'SQLAlchemy', 'Supabase', 'SQLite', 'MongoDB'] },
  { name: 'AI & DATA SCIENCE/', skills: ['PyTorch', 'Pandas', 'NumPy', 'OpenCV', 'Google ADK', 'YOLO', 'Hugging Face', 'AI Agents'] },
];

export const terminalCommands = [
  'help', 'about', 'whoami', 'identity', 'location', 'status', 'availability', 'leadership', 'department', 'tedx',
  'projects', 'featured', 'ascent-safety', 'soc-io', 'ascent-integrity', 'e-cycle', 'black-hole', 'stegosafety',
  'stack', 'skills', 'cybersecurity', 'networking', 'development', 'backend', 'cloud', 'devops', 'ai', 'labs',
  'github', 'linkedin', 'leetcode', 'social', 'contact', 'email', 'education', 'journey', 'learning', 'roadmap', 'career',
  'experience', 'open-source', 'operations', 'architecture', 'philosophy', 'values', 'security', 'terminal', 'clear', 'reset'
] as const;
export type TerminalResult = { action: 'output' | 'clear' | 'reset'; lines: string[] };
function projectTerminalOutput(id: string) {
  const project = projects.find(item => item.id === id);
  if (!project) return ['Project not found.'];
  return [
    `${project.name} — ${project.status}`,
    project.description,
    project.links[0] ? `GitHub: ${project.links[0].href}` : 'No verified public repository link supplied.'
  ];
}
export function runTerminalCommand(input: string): TerminalResult {
  const command = input.trim().toLowerCase();
  if (!command) return { action: 'output', lines: [] };
  if (command === 'clear' || command === 'reset') return { action: command, lines: [] };
  const outputs: Record<string, string[]> = {
    help: [`Available commands (${terminalCommands.length}):`, terminalCommands.slice(0, 12).join(' · '), terminalCommands.slice(12, 24).join(' · '), terminalCommands.slice(24, 36).join(' · '), terminalCommands.slice(36).join(' · ')],
    about: ['Utkarsh Khairnar — IT Engineering student focused on cybersecurity, cloud systems and practical tools.', 'Build. Break. Understand.'],
    whoami: ['Utkarsh Khairnar', 'Information Technology Engineering Student | Cybersecurity', 'Department Event Head | TEDx MET Nashik Event Team Member', 'Nashik, Maharashtra, India', 'Detect. Prevent. Protect.'],
    identity: ['ASCENT U3', 'Cybersecurity · Systems · AI', 'Information Technology Engineering student'],
    location: ['Nashik, Maharashtra, India', 'Open to cybersecurity internships, collaborations and event-led opportunities.'],
    status: ['IT Engineering student at MET BKC IOE, Nashik.', 'Focused on cybersecurity, cloud systems, AI-assisted defense and responsible event execution.', ...projects.map(project => `${project.name}: ${project.status}.`), 'Project status is described conservatively; planned work is not presented as shipped.'],
    availability: ['OPEN TO OPPORTUNITIES', 'Cybersecurity internships · security projects · event collaborations'],
    leadership: ['Department Event Head', 'TEDx MET Nashik Event Team Member', 'Planning, coordination, communication and execution are part of the work.'],
    department: ['Role: Department Event Head', 'Focus: own event planning, coordination and delivery across the department.'],
    tedx: ['Role: TEDx MET Nashik Event Team Member', 'Focus: collaborate with the event team to help deliver a high-quality TEDx experience.'],
    projects: projects.map(project => `${project.name} — ${project.status}`),
    featured: ['Featured build: ASCENT SAFETY — Active development', 'Security monitoring, threat analysis and operator-focused visibility.'],
    'ascent-safety': projectTerminalOutput('ascent-safety'),
    'soc-io': projectTerminalOutput('soc-io'),
    'ascent-integrity': projectTerminalOutput('ascent-integrity'),
    'e-cycle': projectTerminalOutput('e-cycle'),
    'black-hole': projectTerminalOutput('black-hole'),
    stegosafety: projectTerminalOutput('stegosafety'),
    stack: stackGroups.map(group => `${group.name}   ${group.skills.join(', ')}`),
    skills: ['Tooling is grouped by domain in the Stack section.', ...stackGroups.map(group => `${group.name}   ${group.skills.join(', ')}`)],
    cybersecurity: ['Wazuh · SIEM · Nmap · Wireshark · OWASP Top 10 · MITRE ATT&CK · Cryptography · Threat Detection'],
    networking: ['Linux · Ubuntu · Kali Linux · TCP/IP · DNS · SSH · HTTP/HTTPS · Windows Server'],
    development: ['Python · C++ · C · Java · JavaScript · TypeScript · React · Tailwind CSS'],
    backend: ['FastAPI · Flask · PostgreSQL · MySQL · SQLAlchemy · Supabase · SQLite · MongoDB'],
    cloud: ['AWS · Docker · Git · GitHub · Cloudflare · GitHub Actions · Render'],
    devops: ['AWS · Docker · Git · GitHub · Cloudflare · GitHub Actions · Render'],
    ai: ['PyTorch · Pandas · NumPy · OpenCV · Google ADK · YOLO · Hugging Face · AI Agents'],
    labs: ['Wazuh · SIEM · Nmap · Wireshark · OWASP Top 10 · MITRE ATT&CK · Cryptography · Threat Detection'],
    github: ['GitHub: https://github.com/uskascent-svg', 'Public source trail: ASCENT SAFETY · SOC-IO · AscentIntegrity · E-Cycle · black_hole'],
    linkedin: ['LinkedIn: https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/', 'Professional network and collaboration channel.'],
    leetcode: ['LeetCode: https://leetcode.com/u/AscentU3/', 'Problem-solving and practice profile.'],
    social: ['GitHub: https://github.com/uskascent-svg', 'LinkedIn: https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/', 'LeetCode: https://leetcode.com/u/AscentU3/'],
    contact: [email, 'GitHub: https://github.com/uskascent-svg', 'LinkedIn: https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/', 'LeetCode: https://leetcode.com/u/AscentU3/'],
    email: [email, 'Use the contact form to prepare a message in your email app.'],
    education: ['Information Technology Engineering', 'MET BKC IOE, Nashik', 'Currently pursuing'],
    journey: ['No finish line. Just the next layer.', 'Building a stronger foundation through labs, projects and collaboration.'],
    learning: ['Cloud & infrastructure', 'Linux & networking', 'Security analysis & detection', 'Shipping better systems'],
    roadmap: ['Next layers: reliable security telemetry, cloud integrations, stronger infrastructure and verified deployments.'],
    career: ['Education: IT Engineering at MET BKC IOE, Nashik.', 'Direction: cybersecurity, cloud systems and AI-assisted defense.', 'Open to internships, collaborations and event-led opportunities.'],
    experience: ['Department Event Head', 'TEDx MET Nashik Event Team Member', 'IT Engineering student at MET BKC IOE, Nashik'],
    'open-source': ['Public repositories: https://github.com/uskascent-svg?tab=repositories', 'Read the source, inspect the status, follow the next layer.'],
    operations: ['Event coordination · security operations · workflow design · documentation · responsible delivery'],
    architecture: ['Portfolio: React + TypeScript + Vite', 'Projects: Flask / FastAPI / SQLite / PostgreSQL / C++ / OpenGL across separate repositories.'],
    philosophy: ['Curiosity is the engine.', 'Security is the direction.', 'Build. Break. Understand.'],
    values: ['Evidence over exaggeration.', 'Useful systems over empty claims.', 'Clear status, honest limitations, steady iteration.'],
    security: ['Detect. Prevent. Protect.', 'Explore security analytics, SOC workflows, evidence integrity and cloud fundamentals.'],
    terminal: ['PROFILE TERMINAL', `Commands loaded: ${terminalCommands.length}`, 'Use help to inspect the command map.'],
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
