import { Activity, ArrowUpRight, Fingerprint, Github, ExternalLink, ShieldCheck, Recycle, FileCheck2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { projects, type PortfolioProject } from '@/lib/portfolio-data';

function getProjectLinks(project: PortfolioProject) {
  const github = project.links.find(link => /github/i.test(link.label) || /github\.com/i.test(link.href));
  const live = project.links.find(link => /live|demo|app|deployment/i.test(link.label));
  return { github, live };
}

function ProjectLinks({ project, compact = false }: { project: PortfolioProject; compact?: boolean }) {
  const { github, live } = getProjectLinks(project);
  return <div className={compact ? 'project-card-links' : 'project-links'}>
    {github && <a href={github.href} target="_blank" rel="noopener noreferrer" aria-label={compact ? `Open ${project.name} GitHub repository` : undefined}><Github size={15} aria-hidden="true" /><span>{compact ? 'GitHub' : 'Source code'}</span><ArrowUpRight size={13} aria-hidden="true" /></a>}
    {live && <a href={live.href} target="_blank" rel="noopener noreferrer" aria-label={compact ? `Open ${project.name} live application` : undefined}><ExternalLink size={14} aria-hidden="true" /><span>{compact ? 'Live demo' : 'Live application'}</span><ArrowUpRight size={13} aria-hidden="true" /></a>}
  </div>;
}

function EvidenceList({ items, empty }: { items?: string[]; empty: string }) {
  if (!items?.length) return <p className="project-evidence-empty">{empty}</p>;
  return <ul className="project-evidence-list">{items.map((item, index) => <li key={index}><span className="evidence-marker" aria-hidden="true">+</span><span>{item}</span></li>)}</ul>;
}

function StackTags({ project }: { project: PortfolioProject }) {
  return <div className="project-stack">
    <div><h4>Technology stack</h4><div className="tags">{project.implemented.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
  </div>;
}

const featuredProjectIds = ['ascent-safety', 'e-cycle', 'stegosafety', 'ascent-integrity'];
const featuredProjects = featuredProjectIds.map(id => projects.find(project => project.id === id)).filter((project): project is PortfolioProject => Boolean(project));

function ProjectCaseStudy({ project }: { project: PortfolioProject }) {
  return <DialogContent className={`project-dialog project-${project.id}`}>
    <DialogHeader>
      <span className="mono-label project-dialog-kicker">{project.domain}</span>
      <DialogTitle>{project.name}</DialogTitle>
      <DialogDescription>{project.description}</DialogDescription>
      <div className="project-status-line"><span className="project-status-dot" /> <span>BUILD STATUS</span><strong>{project.status}</strong></div>
    </DialogHeader>

    <section className="project-case-section">
      <h3>01 / The problem</h3>
      <p>{project.problem}</p>
    </section>
    <section className="project-case-section">
      <h3>02 / What was built</h3>
      <p>{project.overview}</p>
      <p className="project-case-approach">{project.approach}</p>
    </section>
    <section className="project-case-section">
      <h3>03 / Implementation evidence</h3>
      <p className="project-evidence-intro">Concrete capabilities documented in the project repository:</p>
      <EvidenceList items={project.evidence} empty="Implementation evidence has not yet been documented." />
    </section>
    <section className="project-case-section">
      <h3>04 / Technical workflow</h3>
      <div className="project-architecture-flow"><span className="architecture-label">SYSTEM PATH</span><p>{project.architecture}</p></div>
    </section>
    <section className="project-case-section">
      <h3>05 / Verification & testing</h3>
      <p className="project-evidence-intro">How the implementation is checked, based on the repository's documented test strategy:</p>
      <EvidenceList items={project.validation} empty="Test evidence is not yet documented." />
    </section>
    <section className="project-case-section project-boundaries">
      <h3>06 / Known limitations</h3>
      <p className="project-evidence-intro">Scope boundaries are shown explicitly so the project is not mistaken for a more mature system than it is.</p>
      <EvidenceList items={project.limitations} empty="No limitations have been documented yet." />
    </section>
    <section className="project-case-section">
      <h3>07 / Technology & source</h3>
      <StackTags project={project} />
      <ProjectLinks project={project} />
    </section>
  </DialogContent>;
}

export function ProjectShowcase() {
  return <div className="project-showcase">
    <p className="showcase-intro">Selected security projects, presented through implementation details, repository-backed evidence and explicit engineering boundaries.</p>
    <div className="projects-grid featured-two">{featuredProjects.map((project, index) => {
      const Icon = project.id === 'ascent-safety' ? ShieldCheck : project.id === 'e-cycle' ? Recycle : project.id === 'ascent-integrity' ? FileCheck2 : Fingerprint;
      const quickStack = project.implemented.slice(0, 4);
      return <article id={`project-${project.id}`} className={`project project-${project.id} project-compact`} key={project.id} aria-labelledby={`title-${project.id}`}>
        <div className="project-compact-mark" aria-hidden="true"><Icon size={25} strokeWidth={1.35} /><span className="mono-label">0{index + 1} / SELECTED BUILD</span></div>
        <div className="project-domain mono-label">{project.domain}</div>
        <h3 id={`title-${project.id}`}>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-quick-stack" aria-label="Key technologies">{quickStack.map(tag => <span className="project-tech-chip" key={tag}>{tag}</span>)}</div>
        <ProjectLinks project={project} compact />
        <div className="project-foot"><Dialog>
          <DialogTrigger asChild><Button variant="cyberOutline" aria-label={`Explore project: ${project.name}`}>Explore case study <ArrowUpRight size={16} /></Button></DialogTrigger>
          <ProjectCaseStudy project={project} />
        </Dialog></div>
      </article>;
    })}</div>
  </div>;
}
