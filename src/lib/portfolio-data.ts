export const email = 'uskascent@gmail.com';
export type Milestone = { label: string; state: 'Implemented' | 'In progress' | 'Planned'; detail: string };
export type PortfolioProject = {
  id: string; name: string; domain: string; description: string; status: string; problem: string; approach: string;
  overview: string; architecture: string; progress: string[]; next: string[];
  implemented: string[]; planned: string[]; milestones: Milestone[];
  links: { label: string; href: string }[];
};
export const projects: PortfolioProject[] = [
  {
    "id": "ecycle",
    "name": "E-Cycle",
    "domain": "Circular economy / full-stack",
    "description": "E-Waste Collection & Circular Economy Platform",
    "status": "Runnable educational project",
    "problem": "E-waste collection needs traceable submissions, coordinated pickups and accountable processing.",
    "approach": "A Flask-backed platform connects device submissions, recommendations, tracking, community drives and admin operations.",
    "overview": "A runnable educational e-waste collection platform, not a fully audited production service. The repository documents accounts, recommendations, community drives, impact statistics and operational workflows.",
    "architecture": "HTML / CSS / JavaScript frontend \u2192 Python / Flask JSON API \u2192 SQLite. Gemini assistant calls run server-side when configured. Render deployment is documented; durable production storage remains outstanding.",
    "implemented": [
      "HTML",
      "CSS",
      "JavaScript",
      "Python",
      "Flask",
      "SQLite"
    ],
    "planned": [
      "PostgreSQL/Supabase migration",
      "Private object storage",
      "Email verification",
      "Password recovery",
      "Distributed rate limiting"
    ],
    "progress": [
      "Documented: device submissions, recommendations, tracking, user accounts, community collection drives and impact statistics.",
      "Documented: pickup-slot capacity and ownership checks, audit records, server-issued processing certificates and public token verification. Certificates are platform records, not statutory certifications.",
      "Documented: server-side Gemini assistant, admin workflows/operations, API health checks and security headers.",
      "README reports 42 backend regression tests passing; this portfolio has not independently run that repository suite.",
      "Educational project, not a fully audited production service. The documented Render demo uses SQLite; ephemeral storage is unsuitable for durable production records."
    ],
    "next": [
      "Migrate to managed PostgreSQL/Supabase with backup and deployment validation.",
      "Add private object storage, email verification and password recovery.",
      "Address production-grade distributed rate limiting and durable storage."
    ],
    "milestones": [
      {
        "label": "Collection & operational workflows",
        "state": "Implemented",
        "detail": "README documents submissions, recommendations, tracking, drives, pickups and admin workflows."
      },
      {
        "label": "Ownership, audit & certificate checks",
        "state": "Implemented",
        "detail": "Documented capacity/ownership checks, audit records and public certificate token verification."
      },
      {
        "label": "Backend regression suite",
        "state": "Implemented",
        "detail": "README-reported 42 passing tests, not independently rerun for this portfolio."
      },
      {
        "label": "Production storage & account recovery",
        "state": "Planned",
        "detail": "PostgreSQL/Supabase migration, private storage, verification, recovery and distributed rate limiting remain outstanding."
      }
    ],
    "links": [
      {
        "label": "GitHub repository",
        "href": "https://github.com/uskascent-svg/E-cycle"
      },
      {
        "label": "Documented demo",
        "href": "https://e-cycle-xyv5.onrender.com"
      }
    ]
  },
  {
    "id": "raju",
    "name": "Raju's Royal Artifacts",
    "domain": "Agentic AI / conversational shop",
    "description": "AI-Powered Bargaining Shopkeeper Agent with Gemini & ADK",
    "status": "Completed runnable project \u00b7 local demo",
    "problem": "A conversational shopkeeper must bargain while respecting actual inventory and out-of-stock items.",
    "approach": "A Gemini-powered ADK agent uses inventory function calling and a bargaining persona in a stateful FastAPI runtime.",
    "overview": "A completed runnable bargaining-shopkeeper project implementing the official Google codelab. The demo is a local quick start at http://localhost:8000, not a public deployment.",
    "architecture": "HTML5 / CSS / JavaScript responsive glassmorphism UI \u2192 FastAPI 0.141 \u2192 Google ADK 2.6.2 InMemoryRunner with stateful sessions \u2192 Google Gemini 3 and a Python inventory function. Requires Python 3.10+ and a configured Gemini API key.",
    "implemented": [
      "Python 3.10+",
      "Google Gemini 3",
      "Google ADK 2.6.2",
      "FastAPI 0.141",
      "HTML5",
      "CSS",
      "JavaScript"
    ],
    "planned": [],
    "progress": [
      "Documented real-time inventory function calling, bargaining persona and out-of-stock handling.",
      "FastAPI ADK runtime uses stateful sessions and in-memory inventory.",
      "Responsive glassmorphism UI and cross-platform setup scripts are documented for Windows, Linux and macOS.",
      "README provides pytest instructions for agent/tool tests; it does not supply a passing test count.",
      "Runnable locally at http://localhost:8000; no public live deployment is claimed."
    ],
    "next": [
      "Follow the documented local quick start with Python 3.10+ and a private Gemini API key.",
      "Run the documented pytest agent/tool tests in the configured environment."
    ],
    "milestones": [
      {
        "label": "Inventory & bargaining agent",
        "state": "Implemented",
        "detail": "Gemini/ADK persona, inventory function calling and out-of-stock handling are documented."
      },
      {
        "label": "Stateful runtime & responsive UI",
        "state": "Implemented",
        "detail": "FastAPI ADK sessions, glassmorphism UI and cross-platform setup scripts are documented."
      },
      {
        "label": "Local verification instructions",
        "state": "Implemented",
        "detail": "README includes local quick start and pytest instructions. No public deployment or passing test count is asserted."
      }
    ],
    "links": [
      {
        "label": "GitHub repository",
        "href": "https://github.com/uskascent-svg/Utkarsh-Raju-shop-agent"
      },
      {
        "label": "Google codelab",
        "href": "https://codelabs.developers.google.com/agentic-app-gemini-3-adk"
      }
    ]
  }
];

export const stackGroups = [
  {
    "name": "CYBERSECURITY/",
    "skills": [
      "Wazuh",
      "SOC-operations",
      "threat-detection",
      "vulnerability-assessment"
    ]
  },
  {
    "name": "NETWORKING/",
    "skills": [
      "network-security",
      "DNS",
      "TCP/IP",
      "OSI",
      "TLS-HTTPS",
      "VPNs"
    ]
  },
  {
    "name": "DEVELOPMENT/",
    "skills": [
      "Python",
      "C++",
      "Java",
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "FastAPI",
      "Flask"
    ]
  },
  {
    "name": "BACKEND/",
    "skills": [
      "SQLAlchemy",
      "REST-APIs (learning)",
      "Postman (learning)"
    ]
  },
  {
    "name": "DATABASES/",
    "skills": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis (learning)"
    ]
  },
  {
    "name": "CLOUD/",
    "skills": [
      "AWS",
      "Azure",
      "Google-Cloud",
      "cloud-CLI-tools"
    ]
  },
  {
    "name": "INFRASTRUCTURE/",
    "skills": [
      "Docker",
      "Kubernetes",
      "Terraform",
      "Ansible",
      "Linux",
      "Bash"
    ]
  },
  {
    "name": "DEVOPS/",
    "skills": [
      "CI-CD",
      "GitHub-Actions",
      "Git",
      "GitHub",
      "pytest"
    ]
  },
  {
    "name": "AI-VISION/",
    "skills": [
      "YOLO",
      "PyTorch",
      "Google-ADK",
      "Antigravity"
    ]
  },
  {
    "name": "DEVELOPER-TOOLS/",
    "skills": [
      "VS-Code",
      "Visual-Studio"
    ]
  },
  {
    "name": "PAYMENTS/",
    "skills": [
      "Razorpay",
      "Stripe"
    ]
  },
  {
    "name": "SECURITY-LABS/",
    "skills": [
      "Kali-Linux"
    ]
  }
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
    status: ['IT Engineering student at MET BKC IOE, Nashik.', 'Seeking cybersecurity internships and project collaborations.', ...projects.map(project => `${project.name}: ${project.status}.`), 'E-Cycle: educational, not fully audited production; production migration and account-recovery work remain outstanding.', "Raju's Royal Artifacts: local quick start only; no public deployment claimed."],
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