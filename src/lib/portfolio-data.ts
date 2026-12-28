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
    description: 'A security monitoring and analysis workspace for investigating threats across network, endpoint and user-facing attack surfaces.',
    status: 'Cybersecurity platform',
    overview: 'ASCENT SAFETY is a modular cybersecurity platform designed around a central security operations workspace. It brings together threat analysis, network and endpoint visibility, phishing review, sensor views and security reporting to help organise investigation and understand security signals.',
    problem: 'Security information is often spread across separate tools and data sources. This makes it harder to build a unified view of activity, review suspicious behaviour and communicate findings clearly.',
    approach: 'The platform combines focused analysis areas in one operator-oriented interface. Its application structure separates the web dashboard, API services and relational data layer, providing a foundation for security workflows and investigation.',
    architecture: 'Next.js and React with TypeScript provide the web interface. Python FastAPI exposes backend services, while PostgreSQL stores application data through SQLAlchemy models and Alembic migrations.',
    implemented: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Alembic'],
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
    planned: [], progress: [], next: [], milestones: [],
    links: [
      { label: 'Live web app', href: 'https://ascent-stegosafety.onrender.com' },
      { label: 'GitHub repository', href: 'https://github.com/uskascent-svg/StegoSafety' }
    ]
  },
  {
    id: 'e-cycle',
    name: 'E-CYCLE',
    domain: 'Sustainability / Full-stack development',
    description: 'An e-waste management platform connecting device submissions, collection, recycling partners and processing records.',
    status: 'E-waste management platform',
    overview: 'E-Cycle is a full-stack platform that supports responsible electronic-waste collection. It organises the journey from device submission and pickup scheduling to recycling-partner coordination, processing updates and certificates.',
    problem: 'People and organisations need a clearer way to hand over unwanted electronics and follow what happens after collection. Recycling teams also need structured tools to coordinate pickups and record processing activity.',
    approach: 'The application connects user-facing submission and tracking workflows with operational features for administrators, distributors and recycling facilities. Records support collection coordination and visibility into processing activity.',
    architecture: 'A web interface built with HTML, CSS and JavaScript communicates with a Python Flask application through REST endpoints. SQLite provides the application data store, with role-aware workflows for users and operational teams.',
    implemented: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS', 'SQLite', 'REST APIs', 'Unittest'],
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
    email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(sender.trim()) ? '' : 'Please enter a valid email address.',
    message: message.trim() ? '' : 'Please enter a message.',
  };
}
export function contactDraft(name: string, sender: string, message: string) {
  return `mailto:${email}?subject=${encodeURIComponent(`Portfolio enquiry from ${name.trim()}`)}&body=${encodeURIComponent(`Hi Utkarsh,\\n\\n${message.trim()}\\n\\n${name.trim()}\\n${sender.trim()}`)}`;
}
