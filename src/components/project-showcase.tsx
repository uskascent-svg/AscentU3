import { useState } from 'react';
import { ArrowUpRight, ShieldCheck, Radar, Fingerprint, FileCheck2, Recycle, Orbit, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { projects, type PortfolioProject } from '@/lib/portfolio-data';

function ProjectLinks({ project, compact = false }: { project: PortfolioProject; compact?: boolean }) {
  const github = project.links.find(link => /github/i.test(link.label) || /github\\.com/i.test(link.href));
  const live = project.links.find(link => /live|deployment|demo|app/i.test(link.label));
  return <div className={compact ? 'project-card-links' : 'project-links'}>
    {github && <a href={github.href} target="_blank" rel="noopener noreferrer"><Github size={14} /> GitHub <ExternalLink size={12} /></a>}
    {live && <a href={live.href} target="_blank" rel="noopener noreferrer"><ExternalLink size={13} /> Live site <ArrowUpRight size={13} /></a>}
    {!live && compact && <span className="project-no-live">No live demo</span>}
  </div>;
}

function StackTags({ project }: { project: PortfolioProject }) {
  return <div className="project-stack">
    <div><h4>Implemented technologies</h4>{project.implemented.length ? <div className="tags">{project.implemented.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div> : <p>No verified implementation supplied.</p>}</div>
    {project.planned.length > 0 && <div><h4>Planned / outstanding</h4><div className="tags">{project.planned.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>}
  </div>;
}

export function ProjectShowcase() {
  const [activeId, setActiveId] = useState('ascent-safety');
  const activeProject = projects.find(project => project.id === activeId) ?? projects[0];
  return <div className="project-showcase">
    <p className="showcase-intro">A selection of projects across cybersecurity, software engineering and applied research. Open a project to explore its architecture, implementation and development status.</p>
    <div className="projects-grid featured-two">{projects.map((project, index) => {
      const Icon = project.id === 'ascent-safety' ? ShieldCheck : project.id === 'soc-io' ? Radar : project.id === 'ascent-integrity' ? FileCheck2 : project.id === 'e-cycle' ? Recycle : project.id === 'black-hole' ? Orbit : Fingerprint;
      return <article id={`project-${project.id}`} className={`project project-${project.id} project-compact`} key={project.id} aria-labelledby={`title-${project.id}`}>
        <div className="project-compact-mark" aria-hidden="true"><Icon size={25} strokeWidth={1.35} /><span className="mono-label">0{index + 1}</span></div>
        <h3 id={`title-${project.id}`}>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ProjectLinks project={project} compact />
        <div className="project-foot"><Dialog onOpenChange={open => { if (open) setActiveId(project.id); }}>
          <DialogTrigger asChild><Button variant="cyberOutline" aria-label={`Explore project: ${project.name}`}>Explore <ArrowUpRight size={16} /></Button></DialogTrigger>
          <DialogContent className={`project-dialog project-${project.id}`}>
            <DialogHeader>
              <span className="mono-label project-dialog-kicker">{project.domain} · {project.status}</span>
              <DialogTitle>{project.name}</DialogTitle>
              <DialogDescription>{project.description}</DialogDescription>
            </DialogHeader>
            <section><h3>01 / Project overview</h3><p>{project.overview}</p></section>
            <section><h3>02 / Problem</h3><p>{project.problem}</p></section>
            <section><h3>03 / Solution & approach</h3><p>{project.approach}</p></section>
            <section><h3>04 / Architecture</h3><p>{project.architecture}</p></section>
            <section><h3>05 / Technology</h3><StackTags project={project} /></section>
            <section><h3>06 / Current implementation & progress</h3><ul>{project.progress.map(line => <li key={line}>{line}</li>)}</ul></section>
            <section><h3>07 / Next milestones</h3><ul>{project.next.map(line => <li key={line}>{line}</li>)}</ul></section>
            <section><h3>08 / Project links</h3><ProjectLinks project={project} /></section>
          </DialogContent>
        </Dialog></div>
      </article>;
    })}</div>
    <section className="build-roadmap" aria-labelledby="build-status-title">
      <div className="roadmap-heading"><div><span className="mono-label">DEVELOPMENT NOTES / NO COMPLETION PERCENTAGES</span><h3 id="build-status-title">Build status & roadmap</h3></div><p>Choose a project, then expand a milestone for context.</p></div>
      <div role="group" aria-label="Select project roadmap" className="project-selector">{projects.map(project => <Button key={project.id} variant={activeId === project.id ? 'cyber' : 'cyberOutline'} aria-pressed={activeId === project.id} aria-controls="active-roadmap" onClick={() => setActiveId(project.id)}>{project.name}</Button>)}</div>
      {activeProject && <div id="active-roadmap" className="active-roadmap"><p className="roadmap-current" role="status">{activeProject.name} — {activeProject.status}</p><div className="milestone-list">{activeProject.milestones.map(milestone => <details key={`${activeProject.id}-${milestone.label}`}><summary><span>{milestone.label}</span><span className={`milestone-state state-${milestone.state.toLowerCase().replace(/\\s+/g, '-')}`}>{milestone.state}</span></summary><p>{milestone.detail}</p></details>)}</div></div>}
    </section>
  </div>;
}
