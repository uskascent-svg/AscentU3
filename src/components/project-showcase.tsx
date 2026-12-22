import { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Radar, Fingerprint, FileCheck2, Recycle, Orbit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { projects, type PortfolioProject } from '@/lib/portfolio-data';

function StackTags({ project }: { project: PortfolioProject }) {
  return <div className="project-stack">
    <div><h4>Implementation stack</h4>{project.implemented.length ? <div className="tags">{project.implemented.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div> : <p>No verified implementation supplied.</p>}</div>
    {project.planned.length > 0 && <div><h4>Outstanding / planned</h4><div className="tags">{project.planned.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>}
  </div>;
}

export function ProjectShowcase() {
  const [activeId, setActiveId] = useState('ascent-safety');
  const activeProject = projects.find(project => project.id === activeId) ?? projects[0];
  return <div className="project-showcase">
    <p className="showcase-intro">Selected builds spanning security operations, evidence integrity, sustainability, scientific simulation and applied-cryptography research. Explore each project’s current status and technical direction.</p>
    <div className="projects-grid featured-two">{projects.map((project, index) => {
      const Icon = project.id === 'ascent-safety' ? ShieldCheck : project.id === 'soc-io' ? Radar : project.id === 'ascent-integrity' ? FileCheck2 : project.id === 'e-cycle' ? Recycle : project.id === 'black-hole' ? Orbit : Fingerprint;
      const mode = project.id === 'ascent-safety' ? 'DEFEND' : project.id === 'soc-io' ? 'ANALYSE' : project.id === 'ascent-integrity' ? 'VERIFY' : project.id === 'e-cycle' ? 'CIRCULATE' : project.id === 'black-hole' ? 'LENS' : 'PROTECT';
      return <article id={`project-${project.id}`} className={`project project-${project.id} ${activeId === project.id ? 'project-selected' : ''}`} key={project.id} aria-labelledby={`title-${project.id}`}>
        <div className="project-visual" aria-hidden="true"><Icon size={46} strokeWidth={1} /><span className="mono-label">0{index + 1} / {mode}</span></div>
        <div className="project-top"><span className="mono-label">{project.domain}</span><span className="project-status">{project.status}</span></div>
        <h3 id={`title-${project.id}`}>{project.name}</h3>
        <p className="project-description">{project.description}</p><p><strong>Problem</strong>{project.problem}</p><p><strong>Approach</strong>{project.approach}</p>
        <StackTags project={project} />
        <div className="project-foot"><Dialog onOpenChange={open => { if (open) setActiveId(project.id); }}>
          <DialogTrigger asChild><Button variant="cyberOutline" aria-label={`Explore project: ${project.name}`}>Explore project <ArrowUpRight size={16} /></Button></DialogTrigger>
          <DialogContent className={`project-dialog project-${project.id}`}>
            <DialogHeader><span className="mono-label project-status">{project.status}</span><DialogTitle>{project.name}</DialogTitle><DialogDescription>{project.domain}. Development notes, not a production-readiness claim.</DialogDescription></DialogHeader>
            <section><h3>Overview</h3><p>{project.overview}</p></section>
            <section><h3>Architecture / Stack</h3><p>{project.architecture}</p><StackTags project={project} /></section>
            <section><h3>Current progress</h3><ul>{project.progress.map(line => <li key={line}>{line}</li>)}</ul></section>
            <section><h3>Next milestones</h3><ul>{project.next.map(line => <li key={line}>{line}</li>)}</ul></section>
            <section><h3>Links</h3>{project.links.length ? <div className="project-links">{project.links.map(link => <Button key={link.href} variant="cyberOutline" asChild><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={16} /></a></Button>)}</div> : <p>No verified repository or deployment link supplied.</p>}</section>
          </DialogContent>
        </Dialog></div>
      </article>;
    })}</div>
    <section className="build-roadmap" aria-labelledby="build-status-title">
      <div className="roadmap-heading"><div><span className="mono-label">DEVELOPMENT NOTES / NO COMPLETION PERCENTAGES</span><h3 id="build-status-title">Build status & roadmap</h3></div><p>Choose a project, then expand a milestone for context.</p></div>
      <div role="group" aria-label="Select project roadmap" className="project-selector">{projects.map(project => <Button key={project.id} variant={activeId === project.id ? 'cyber' : 'cyberOutline'} aria-pressed={activeId === project.id} aria-controls="active-roadmap" onClick={() => setActiveId(project.id)}>{project.name}</Button>)}</div>
      {activeProject && <div id="active-roadmap" className="active-roadmap"><p className="roadmap-current" role="status">{activeProject.name} — {activeProject.status}</p><div className="milestone-list">{activeProject.milestones.map(milestone => <details key={`${activeProject.id}-${milestone.label}`}><summary><span>{milestone.label}</span><span className={`milestone-state state-${milestone.state.toLowerCase().replace(/\s+/g, '-')}`}>{milestone.state}</span></summary><p>{milestone.detail}</p></details>)}</div></div>}
    </section>
  </div>;
}
