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
    id: 'e-cycle',
    name: 'E-CYCLE',
    domain: 'Sustainability / Full-stack platform',
    description: 'E-waste collection and circular-economy platform',
    status: 'Full-stack platform',
    problem: 'Responsible e-waste disposal needs a clear path from device submission to pickup, processing, tracking and community impact.',
    approach: 'A Flask and SQLite platform connects submissions with recycling partners, pickup scheduling, tracking, processing records, certificates, community drives and admin operations.',
    overview: 'E-Cycle is a practical e-waste management platform for responsible disposal. The repository documents user accounts, device submissions, recommendations, pickup scheduling, tracking, processing certificates, community drives and role-aware operational workflows.',
    architecture: 'HTML / CSS / vanilla JavaScript frontend → Python Flask JSON API → SQLite persistence. Optional server-side Gemini assistance is enabled only when its server secret is configured; the project documents a future PostgreSQL / private-storage migration.',
    implemented: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS', 'SQLite', 'REST APIs', 'Unittest'],
    planned: ['Managed PostgreSQL or Supabase migration', 'Private object storage for evidence', 'Email verification and password recovery', 'Distributed rate limiting', 'Production monitoring and durable deployment'],
    progress: [
      'User submissions, recommendations, pickup slots, tracking and community collection drives are part of the documented workflow.',
      'Admin, distributor and facility operations include assignments, intake records, processing evidence and notifications.',
      'Server-issued processing certificates and public-safe verification are documented features.',
      'The current implementation remains a practical project and still documents production-storage and deployment limitations.'
    ],
    next: [
      'Move durable records and evidence storage to managed production services.',
      'Complete deployment validation with HTTPS, backups, monitoring and operational runbooks.',
      'Add email lifecycle features and production-grade distributed protections.'
    ],
    milestones: [
      { label: 'E-waste submission and tracking foundation', state: 'Implemented', detail: 'The documented Flask / SQLite workflow covers submissions, tracking, recommendations and collection drives.' },
      { label: 'Pickup and processing operations', state: 'Implemented', detail: 'Capacity-managed pickups, distributor assignments, facility intake and processing evidence are documented in the repository.' },
      { label: 'Certificates and audit visibility', state: 'In progress', detail: 'Server-issued certificates, public-safe verification and audit records are part of the platform and require ongoing validation.' },
      { label: 'Durable production infrastructure', state: 'Planned', detail: 'Managed PostgreSQL, private storage, email workflows and distributed rate limiting remain future work.' }
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/E-cycle' },
      { label: 'Live application', href: 'https://e-cycle-xyv5.onrender.com/register.html' }
    ]
  },
  {
    id: 'black-hole',
    name: 'BLACK HOLE',
    domain: 'C++ / OpenGL / Scientific simulation',
    description: '2D gravitational lensing and 3D GPU-assisted black-hole simulation',
    status: 'Simulation project / fork',
    problem: 'Black-hole visualisation combines demanding graphics, numerical modelling and GPU workloads that are difficult to explore through static diagrams alone.',
    approach: 'A C++17 and OpenGL project explores 2D lensing and a GPU-assisted 3D simulation using CMake, compute shaders and the OpenGL ecosystem.',
    overview: 'BLACK HOLE is a visual simulation project exploring gravitational lensing and black-hole rendering. The public repository is based on the upstream kavan010/black_hole project; the portfolio credits that source and does not claim authorship of the underlying simulation.',
    architecture: 'C++17 application → OpenGL / GLFW / GLEW / GLM → CMake build. The repository guide identifies `2D_lensing.cpp`, `black_hole.cpp` and the GPU compute shader `geodesic.comp` as the key paths.',
    implemented: ['C++17', 'OpenGL', 'GPU compute shaders', 'CMake', 'GLEW', 'GLFW', 'GLM'],
    planned: ['Cross-platform build verification', 'Runtime and controls documentation', 'GPU performance benchmarking', 'Clear upstream attribution in future changes'],
    progress: [
      'The repository documents both a 2D gravitational-lensing path and a 3D GPU-assisted simulation path.',
      'CMake configuration and the OpenGL dependency workflow are documented for Vcpkg and Debian / Ubuntu setups.',
      'The project README preserves upstream attribution to kavan010/black_hole.',
      'Build and runtime success are intentionally not claimed without verification on the target compiler, driver and GPU.'
    ],
    next: [
      'Verify the build and runtime on a current local graphics environment.',
      'Document controls, shader requirements and reproducible benchmark settings.',
      'Keep derivative work clearly attributed while improving navigation and setup guidance.'
    ],
    milestones: [
      { label: '2D lensing and 3D simulation paths', state: 'Implemented', detail: 'The repository documents the 2D and GPU-assisted 3D source paths inherited from the upstream project.' },
      { label: 'CMake and dependency setup', state: 'In progress', detail: 'Vcpkg and system-package workflows are documented; local driver and compiler verification remains environment-dependent.' },
      { label: 'Performance and portability review', state: 'Planned', detail: 'Cross-platform testing, GPU benchmarks and runtime notes still need to be captured.' }
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/uskascent-svg/black_hole' }]
  },
  {
    id: 'stegosafety',
    name: 'ASCENT STEGOSAFETY',
    domain: 'Applied cryptography / Information security',
    description: 'Browser-based encrypted steganography for protecting text, files and multi-file bundles inside PNG images.',
    status: 'Live web app · active development',
    problem: 'Sensitive information needs confidentiality and integrity, while some workflows also require the payload to be carried inside an ordinary-looking image file.',
    approach: 'The browser derives a key from one passphrase with Argon2id, encrypts the payload using XChaCha20-Poly1305, and embeds the authenticated envelope into RGB PNG pixels using LSB steganography.',
    overview: 'ASCENT StegoSafety is a working browser-side image vault. Users can hide text, a single file, or up to 50 files packaged as a ZIP inside an opaque PNG, then recover the payload with the same passphrase and exact downloaded PNG. Processing is performed locally in the browser; the image, passphrase and payload are not sent to an ASCENT API. The project has automated browser round-trip and tamper-detection coverage, but has not undergone a formal independent cryptographic or steganographic audit.',
    architecture: 'PNG carrier → Argon2id passphrase-based key derivation (64 MiB, 3 iterations) → XChaCha20-Poly1305 authenticated encryption → versioned envelope embedded with RGB least-significant-bit encoding. Extraction reads the envelope and authenticates/decrypts it locally. The browser app loads pinned libsodium and JSZip modules from jsDelivr.',
    implemented: ['HTML', 'CSS', 'JavaScript', 'PNG LSB', 'Argon2id', 'XChaCha20-Poly1305', 'libsodium', 'JSZip', 'Playwright', 'pytest', 'GitHub Actions'],
    planned: ['Cross-device Android browser compatibility validation', 'Independent security review', 'Broader image-format robustness testing', 'Accessibility and usability refinements'],
    progress: [
      'Live browser app supports text, arbitrary single-file and multi-file ZIP payload workflows.',
      'Automated tests cover text, file and bundle round trips, reload-before-extraction, wrong-password rejection, tamper detection and browser/Python format compatibility.',
      'GitHub Actions regression runs for the extraction validation changes completed successfully.',
      'The browser processes image, password and payload locally; pinned cryptography and ZIP modules are loaded from jsDelivr.',
      'The app supports opaque PNG carriers up to 15 MiB and 20 megapixels, with an 8 MiB payload ceiling subject to actual image capacity.'
    ],
    next: [
      'Validate the exact downloaded PNG across supported Android browsers and devices.',
      'Expand browser compatibility and malformed-image regression coverage.',
      'Arrange an independent review of the cryptographic format, implementation and steganographic limitations.'
    ],
    milestones: [
      { label: 'Browser-side encryption and PNG embedding', state: 'Implemented', detail: 'Argon2id, XChaCha20-Poly1305 and RGB LSB embedding are implemented in the browser app.' },
      { label: 'Text, file and ZIP bundle extraction', state: 'Implemented', detail: 'Automated round-trip coverage verifies the supported payload workflows and recovery after page reload.' },
      { label: 'Wrong-password and tamper handling', state: 'Implemented', detail: 'Automated checks verify authentication failure for incorrect passwords and modified payload data.' },
      { label: 'Cross-device validation and independent audit', state: 'In progress', detail: 'Automated Chromium tests pass; real-device Android browser compatibility and independent security review remain outstanding.' }
    ],
    links: [
      { label: 'Live web app', href: 'https://ascent-stegosafety.onrender.com' },
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/StegoSafety' }
    ]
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
    cybersecurity: ['Wazuh · SOC operations · Threat detection · Vulnerability assessment · Security analytics'],
    networking: ['Network security · DNS · TCP/IP · OSI model · TLS / HTTPS · VPN'],
    development: ['Python · C++ · Java · JavaScript · TypeScript · React · Next.js · FastAPI · Flask'],
    backend: ['SQLAlchemy · REST APIs · PostgreSQL · MySQL · MongoDB · SQLite · Redis'],
    cloud: ['AWS · Azure · Google Cloud · Docker · Linux · Bash · Terraform'],
    devops: ['Git · GitHub · GitHub Actions · CI / CD · pytest · VS Code'],
    ai: ['YOLO · PyTorch · Google ADK'],
    labs: ['Kali Linux · Wazuh · SOC workflows'],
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
