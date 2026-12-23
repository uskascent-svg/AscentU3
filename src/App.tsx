import { useEffect, useState, type FormEvent, type CSSProperties } from 'react';
import { ArrowUpRight, ArrowDown, ArrowUp, Github, Linkedin, Mail, Code2, Copy, Check, Menu, X, Shield, Terminal, Cloud, MapPin, GraduationCap, ChevronRight, Send, Users, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProfileTerminal } from '@/components/profile-terminal';
import { useGlitchEffects } from '@/hooks/use-glitch-effects';
import { ProjectShowcase } from '@/components/project-showcase';
import { OrbitalScene } from '@/components/hero/OrbitalScene';
import { email, validateContact, contactDraft, stackGroups, profileSignals } from '@/lib/portfolio-data';

const profiles = [
  { name: 'GitHub', href: 'https://github.com/uskascent-svg', Icon: Github },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/utkarsh-khairnar-7a467237b/', Icon: Linkedin },
  { name: 'LeetCode', href: 'https://leetcode.com/u/AscentU3/', Icon: Code2 },
  { name: 'Email', href: `mailto:${email}`, Icon: Mail },
];
const sections = ['About', 'Projects', 'Stack', 'Profiles', 'Leadership', 'Journey', 'Education', 'Contact'];
const orbitTech = [
  { name: 'Python', icon: 'python', color: '3776AB' }, { name: 'C++', icon: 'cplusplus', color: '00599C' },
  { name: 'Java', icon: 'openjdk', color: 'ED8B00' }, { name: 'JavaScript', icon: 'javascript', color: 'F7DF1E' },
  { name: 'TypeScript', icon: 'typescript', color: '3178C6' }, { name: 'React', icon: 'react', color: '61DAFB' },
  { name: 'Next.js', icon: 'nextdotjs', color: 'FFFFFF' }, { name: 'Node.js', icon: 'nodedotjs', color: '5FA04E' },
  { name: 'FastAPI', icon: 'fastapi', color: '009688' }, { name: 'Flask', icon: 'flask', color: 'FFFFFF' },
  { name: 'PostgreSQL', icon: 'postgresql', color: '4169E1' }, { name: 'MySQL', icon: 'mysql', color: '4479A1' },
  { name: 'MongoDB', icon: 'mongodb', color: '47A248' }, { name: 'Redis', icon: 'redis', color: 'FF4438' },
  { name: 'AWS', icon: 'amazonaws', color: 'FF9900' }, { name: 'Azure', icon: 'microsoftazure', color: '0078D4' },
  { name: 'Docker', icon: 'docker', color: '2496ED' }, { name: 'Linux', icon: 'linux', color: 'FCC624' },
  { name: 'Bash', icon: 'gnubash', color: '4EAA25' }, { name: 'Terraform', icon: 'terraform', color: '844FBA' },
  { name: 'Git', icon: 'git', color: 'F05032' }, { name: 'GitHub', icon: 'github', color: 'FFFFFF' },
  { name: 'Wazuh', icon: 'wazuh', color: '00AEEF' }, { name: 'PyTorch', icon: 'pytorch', color: 'EE4C2C' },
  { name: 'YOLO', icon: 'ultralytics', color: 'A6CE39' }, { name: 'Supabase', icon: 'supabase', color: '3FCF8E' },
  { name: 'Vercel', icon: 'vercel', color: 'FFFFFF' }, { name: 'Google ADK', icon: 'google', color: '4285F4' },
];

const orbitStyle = (index: number): CSSProperties => {
  const radii = [46, 41, 36, 31, 27, 23];
  const durations = [31, 37, 26, 43, 34, 48];
  const ring = index % radii.length;
  const duration = durations[ring] + (index % 7) * 1.35;
  const phase = (index * 47.3) % 360;
  const azimuth = ((index * 31) % 58) - 29;
  const tilt = 48 + ((index * 17) % 29);
  return {
    '--orbit-radius': `min(${radii[ring]}vw, ${[320,285,250,215,185,155][ring]}px)`,
    '--orbit-tilt': `${tilt}deg`,
    '--orbit-azimuth': `${azimuth}deg`,
    '--orbit-phase': `${phase}deg`,
    '--orbit-depth': `${(index % 7 - 3) * 15}px`,
    '--orbit-duration': `${duration}s`,
    '--orbit-delay': `-${(index * 5.37) % duration}s`,
    '--orbit-size': `${34 + (index % 4) * 5}px`,
  } as CSSProperties;
};
const learning = [
  { name: 'Cloud & infrastructure', description: 'AWS and Azure fundamentals, IAM, cloud security, and infrastructure-as-code with Terraform.' },
  { name: 'Linux & networking', description: 'Strengthening system fundamentals through Linux, Bash, networking, and hands-on labs.' },
  { name: 'Security analysis & detection', description: 'Exploring SOC workflows, SIEM, threat modelling, and practical detection engineering.' },
  { name: 'Shipping better systems', description: 'Learning CI/CD, Docker, and repeatable workflows to build, test, and document projects.' },
];

function SocialLinks() {
  return <div className="social-links">{profiles.map(({ name, href, Icon }, i) => <div className="flex items-center" key={name}>{i === 3 && <span className="social-divider" />}<Button variant="iconLink" size="icon" asChild><a href={href} target={name === 'Email' ? undefined : '_blank'} rel={name === 'Email' ? undefined : 'noopener noreferrer'} aria-label={name} title={name}><Icon size={17} /></a></Button></div>)}</div>;
}
function Kicker({ number, children }: { number: string; children: string }) {
  return <div className="section-kicker mono-label"><span className="index">{number} /</span> {children}</div>;
}
function Portfolio() {
  const glitchRootRef = useGlitchEffects();
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [copyState, setCopyState] = useState('');
  const [mailOpened, setMailOpened] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-15% 0px -60% 0px', threshold: 0 });
    sections.forEach(name => { const element = document.getElementById(name.toLowerCase()); if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  useEffect(() => { if (!copyState) return; const timer = window.setTimeout(() => setCopyState(''), 3500); return () => window.clearTimeout(timer); }, [copyState]);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopyState('Email copied to clipboard.'); }
    catch { setCopyState('Copy unavailable. Please select the email address.'); }
  }
  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const sender = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const nextErrors = validateContact(name, sender, message);
    setErrors(nextErrors); setMailOpened(false);
    if (Object.values(nextErrors).some(Boolean)) return;
    window.location.href = contactDraft(name, sender, message);
    setMailOpened(true);
  }
  return (
    <div className="portfolio" id="top" ref={glitchRootRef}>
      <div className="portfolio-logo-atmosphere" aria-hidden="true">
        <img className="watermark-logo watermark-python" src="https://cdn.simpleicons.org/python/3776AB" alt="" />
        <img className="watermark-logo watermark-java" src="https://cdn.simpleicons.org/openjdk/ED8B00" alt="" />
        <img className="watermark-logo watermark-node" src="https://cdn.simpleicons.org/nodedotjs/5FA04E" alt="" />
        <img className="watermark-logo watermark-aws" src="https://cdn.simpleicons.org/amazonaws/FF9900" alt="" />
        <img className="watermark-logo watermark-react" src="https://cdn.simpleicons.org/react/61DAFB" alt="" />
        <img className="watermark-logo watermark-linux" src="https://cdn.simpleicons.org/linux/FCC624" alt="" />
        <img className="watermark-logo watermark-docker" src="https://cdn.simpleicons.org/docker/2496ED" alt="" />
        <img className="watermark-logo watermark-github" src="https://cdn.simpleicons.org/github/FFFFFF" alt="" />
        <img className="watermark-logo watermark-shield" src="https://cdn.simpleicons.org/wazuh/00AEEF" alt="" />
        <span className="watermark-orbit watermark-orbit-one" />
        <span className="watermark-orbit watermark-orbit-two" />
        <span className="watermark-orbit watermark-orbit-three" />
        <span className="watermark-orbit watermark-orbit-four" />
        <span className="watermark-orbit watermark-orbit-five" />
        <span className="watermark-ellipse watermark-ellipse-six" />
        <span className="watermark-ellipse watermark-ellipse-seven" />
        <span className="watermark-ellipse watermark-ellipse-eight" />
        <span className="watermark-ellipse watermark-ellipse-nine" />
        <span className="watermark-glow-sphere watermark-glow-sphere-one" />
        <span className="watermark-glow-sphere watermark-glow-sphere-two" />
        <span className="watermark-glow-sphere watermark-glow-sphere-three" />
        <span className="watermark-glow-sphere watermark-glow-sphere-four" />
      </div>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-primary focus:text-primary-foreground focus:p-3">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <nav aria-label="Main navigation" className="desktop-nav">{sections.map(name => <a key={name} className={`nav-link ${active === name.toLowerCase() ? 'active' : ''}`} href={`#${name.toLowerCase()}`} aria-current={active === name.toLowerCase() ? 'location' : undefined}>{name}</a>)}</nav>
          <div className="status mono-label header-status"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
          <button type="button" className="menu-toggle menu-toggle-edge" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
        </div>
        {menuOpen && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav">{sections.map(name => <a key={name} className={`nav-link ${active === name.toLowerCase() ? 'active' : ''}`} href={`#${name.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>}
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid" /><div className="hero-noise" aria-hidden="true" />
          <div className="hero-visual-atmosphere" aria-hidden="true">
            <div className="hero-hud-ring hud-ring-one" /><div className="hero-hud-ring hud-ring-two" />
            <span className="hero-coordinate-tag">ASCENT // 003</span>
            <span className="hero-coordinate-tag hero-coordinate-tag-bottom">SECURITY · SYSTEMS · AI</span>
          </div>
          <div className="shell hero-content">
            <div className="hero-eyebrow mono-label">CYBERSECURITY / SYSTEMS / AI</div>
            <h1 id="hero-title"><span >UTKARSH</span><span className="surname">KHAIRNAR</span></h1>
            <p className="hero-role">Information Technology Engineering Student <span className="text-primary">| Cybersecurity</span></p><p className="brand-tagline">Detect. Prevent. Protect. <span className="cursor" aria-hidden="true" /></p>
            <p className="hero-copy">I build practical security-focused tools and learn by shipping, testing, and documenting.</p>
            <OrbitalScene technologies={orbitTech} portrait="/AscentU3/assets/utkarsh-cutout.webp?v=20261222-4" />
            <div className="hero-actions"><Button variant="cyber" asChild><a href="#projects">Explore projects <ArrowUpRight /></a></Button><Button variant="cyberOutline" asChild><a href="#contact">Connect with me <ArrowUpRight /></a></Button></div>
            <SocialLinks />
            <span className="hero-coordinate mono-label">ASCENT U3</span>
            <div className="hero-bottom mono-label"><span className="flex items-center gap-2"><MapPin size={12} /> NASHIK, MAHARASHTRA, INDIA</span><a href="#about" className="flex items-center gap-3">SCROLL TO EXPLORE <ArrowDown size={13} /></a><span>BUILD. BREAK. UNDERSTAND.</span></div>
          </div>
          <div className="shell terminal-placement"><ProfileTerminal /></div>
        </section>
        <section className="section" id="about" aria-labelledby="about-title"><div className="shell about-layout">
          <div><Kicker number="01">PROFESSIONAL SUMMARY</Kicker><h2 id="about-title">Curiosity is the engine.<br /><em>Security is the direction.</em></h2><div className="about-details"><span><GraduationCap size={15} /> IT Engineering student</span><span><MapPin size={14} /> Nashik, India</span></div></div>
          <div className="about-copy"><p>I'm Utkarsh — an IT Engineering student passionate about cybersecurity, cloud infrastructure, and building more resilient systems.</p><p>I look beyond how technology works to understand how it breaks, where it becomes vulnerable, and how it can be made more secure. I explore threat detection, security automation, and AI-assisted defense, translating technical curiosity into practical tools and real-world projects.</p><div className="inline-availability"><span className="status-dot" /> Seeking cybersecurity internships & collaborations</div></div>
        </div></section>
        <section className="section" id="projects" aria-labelledby="projects-title"><div className="shell">
          <div className="section-heading"><div><Kicker number="02">SELECTED WORK</Kicker><h2 id="projects-title">Ideas, put into <em>practice.</em></h2></div><a className="text-link" href="https://github.com/uskascent-svg?tab=repositories" target="_blank" rel="noopener noreferrer">ALL REPOSITORIES <ArrowUpRight size={15} /></a></div>
          <ProjectShowcase />
        </div></section>
        <section className="section" id="stack" aria-labelledby="stack-title"><div className="shell">
          <div className="section-heading"><div><Kicker number="03">MY TOOLKIT</Kicker><h2 id="stack-title">The stack behind <em>the work.</em></h2></div><span className="mono-label text-muted-foreground hidden sm:block">GITHUB PROFILE STACK / NOT PROFICIENCY RATINGS</span></div>
          <div className="stack-grid">{stackGroups.map(group => <div className="stack-group" key={group.name}><div className="stack-group-head"><Terminal /><h3>{group.name}</h3></div><div className="skills">{group.skills.map(skill => <span className="skill" key={skill}>{skill}</span>)}</div></div>)}</div>
        </div></section>
        <section className="section profile-section" id="profiles" aria-labelledby="profiles-title"><div className="shell">
          <div className="section-heading"><div><Kicker number="04">PROFESSIONAL SIGNALS</Kicker><h2 id="profiles-title">The work is public.<br /><em>The next conversation is yours.</em></h2></div><span className="mono-label text-muted-foreground hidden sm:block">LINKED SOURCES / NO FABRICATED METRICS</span></div>
          <p className="profile-section-intro">A direct path to the public work, professional network and problem-solving profile. Each card opens the source itself, so the latest activity stays current.</p>
          <div className="profile-signals">{profileSignals.map(signal => {
            const Icon = signal.id === 'github' ? Github : signal.id === 'linkedin' ? Linkedin : Code2;
            return <a className={`profile-signal-card profile-signal-${signal.id}`} href={signal.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${signal.name} profile`} key={signal.id}>
              <div className="profile-signal-top"><span className="profile-signal-icon"><Icon size={20} /></span><span className="mono-label">{signal.label}</span></div>
              <h3>{signal.name}</h3><p>{signal.description}</p>
              <div className="profile-signal-foot"><span>{signal.signal}</span><ArrowUpRight size={17} /></div>
            </a>;
          })}</div>
        </div></section>
        <section className="section leadership-section" id="leadership" aria-labelledby="leadership-title"><div className="shell">
          <div className="section-heading"><div><Kicker number="05">LEADERSHIP & EVENTS</Kicker><h2 id="leadership-title">People, production,<br /><em>momentum.</em></h2></div><span className="mono-label text-muted-foreground hidden sm:block">OWNERSHIP / COLLABORATION / DELIVERY</span></div>
          <div className="leadership-grid">
            <article className="leadership-card leadership-department"><div className="leadership-card-top"><span className="leadership-icon"><Users size={21} /></span><span className="mono-label">DEPARTMENT / STUDENT LEADERSHIP</span></div><h3>Department Event Head</h3><p>Taking ownership of department event planning, coordination and delivery while keeping people, timelines and execution aligned.</p><span className="leadership-chip">PLANNING · COORDINATION · OWNERSHIP</span></article>
            <article className="leadership-card leadership-tedx"><div className="leadership-card-top"><span className="leadership-icon"><CalendarDays size={21} /></span><span className="mono-label">TEDX MET NASHIK / EVENT TEAM</span></div><h3>TEDx MET Nashik Event Team Member</h3><p>Contributing to the TEDx MET Nashik event team through collaboration, preparation and the details that help a live experience feel intentional.</p><span className="leadership-chip">TEAMWORK · PROGRAMME SUPPORT · EXECUTION</span></article>
          </div>
        </div></section>
        <section className="section" id="journey" aria-labelledby="journey-title"><div className="shell journey-layout">
          <div><Kicker number="06">CURRENTLY IN PROGRESS</Kicker><h2 id="journey-title">No finish line.<br /><em>Just the next layer.</em></h2><p className="journey-intro">Building a stronger foundation, one lab and one project at a time. Here's where my curiosity is taking me next.</p><a href="#terminal-title" className="text-link mt-5"><Terminal size={15} /> OPEN PROFILE TERMINAL <ArrowUpRight size={14} /></a></div>
          <ol className="learning-list">{learning.map((item, i) => <li key={item.name}><span className="learning-number">0{i + 1}</span><div><h3>{item.name}</h3><p>{item.description}</p></div><ChevronRight /></li>)}</ol>
        </div></section>
        <section className="section" id="education" aria-labelledby="education-title"><div className="shell about-layout"><div><Kicker number="07">EDUCATION</Kicker><h2 id="education-title">A foundation in <em>engineering.</em></h2></div><div className="education-details"><GraduationCap className="text-primary" /><h3>Information Technology Engineering</h3><p>MET BKC IOE, Nashik</p><span className="mono-label text-primary">CURRENTLY PURSUING</span><p>Developing practical security, systems, and cloud computing skills through projects and hands-on labs.</p></div></div></section>
         <section className="section contact" id="contact" aria-labelledby="contact-title"><div className="shell contact-layout">
          <div><Kicker number="08">LET'S CONNECT</Kicker><h2 id="contact-title">Good things start<br />with <em>a conversation.</em></h2><p className="contact-intro">Have an internship, a security project, or an interesting idea? I'd love to hear about it.</p><div className="email-row"><a href={`mailto:${email}`} className="email-address">{email}</a><Button variant="iconLink" size="icon" onClick={copyEmail} aria-label="Copy email address" title={copyState.startsWith('Email copied') ? 'Copied!' : 'Copy email address'}>{copyState.startsWith('Email copied') ? <Check /> : <Copy />}</Button></div><p className="copy-status" role="status">{copyState}</p><SocialLinks /></div>
          <form className="contact-form" onSubmit={submitContact} noValidate onChange={() => setMailOpened(false)}><div className="form-row"><div className="form-field"><label htmlFor="contact-name">YOUR NAME</label><input id="contact-name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} name="name" placeholder="Alex Morgan" autoComplete="name" required maxLength={100} />{errors.name && <span id="name-error" className="field-error" role="alert">{errors.name}</span>}</div><div className="form-field"><label htmlFor="contact-email">YOUR EMAIL</label><input id="contact-email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} name="email" type="email" placeholder="alex@example.com" autoComplete="email" required maxLength={254} />{errors.email && <span id="email-error" className="field-error" role="alert">{errors.email}</span>}</div></div><div className="form-field"><label htmlFor="contact-message">WHAT'S ON YOUR MIND?</label><textarea id="contact-message" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} name="message" placeholder="Let's build something interesting..." required maxLength={5000} />{errors.message && <span id="message-error" className="field-error" role="alert">{errors.message}</span>}</div><div className="form-bottom"><span className="form-note" role="status">{mailOpened ? 'Draft prepared. Nothing has been sent; send it in your email app.' : 'Opens a draft in your email app. No message is sent here.'}</span><Button type="submit" variant="cyber">Prepare email <Send /></Button></div></form>
        </div></section>
      </main>
      <footer className="footer"><div className="shell footer-inner"><a className="footer-brand" href="#top">ASCENT <span>U3</span></a><span className="footer-center">UTKARSH KHAIRNAR / BUILT WITH INTENTION.</span><a href="#top" className="text-link">BACK TO TOP <ArrowUp size={13} /></a></div></footer>
    </div>
  );
}

export default Portfolio;

