import { useState } from "react";
import { ArrowUpRight, ShieldCheck, ScanSearch, ImageLock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { projects, type PortfolioProject } from "@/lib/portfolio-data";

function StackTags({ project }: { project: PortfolioProject }) {
  return <div className="project-stack">
    <div><h4>Verified / documented stack</h4>
      {project.implemented.length ? <div className="tags">{project.implemented.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div> : <p>No implementation stack verified yet.</p>}
    </div>
    {project.planned.length > 0 && <div><h4>Planned / outstanding</h4><div className="tags">{project.planned.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>}
  </div>;
}

export function ProjectShowcase() {
  const [activeId, setActiveId] = useState(projects[0]?.id ?? "");
  const activeProject = projects.find(project => project.id === activeId) ?? projects[0];
  const iconFor = (id: string) => id === "ascent-safety" ? ShieldCheck : id === "soc-io" ? ScanSearch : ImageLock;
  return <div className="project-showcase">
    <p className="showcase-intro">Three security-focused directions. Project status, implementation evidence and limitations are stated explicitly.</p>
    <div className="projects-grid featured-two ascent-featured-three">
      {projects.map(project => {
        const Icon = iconFor(project.id);
        return <article id={`project-${project.id}`} className={`project project-${project.id} ${activeId === project.id ? "project-selected" : ""}`} key={project.id} aria-labelledby={`title-${project.id}`}>
          <div className="project-visual" aria-hidden="true"><Icon size={46} strokeWidth={1} /><span className="mono-label">{project.number} / {project.id === "ascent-safety" ? "THREAT OPS" : project.id === "soc-io" ? "EVENT TRIAGE" : "R&D"}</span></div>
          <div className="project-top"><span className="mono-label">{project.domain}</span><span className="project-status">{project.status}</span></div>
          <h3 id={`title-${project.id}`}>{project.name}</h3>
          <p className="project-description">{project.description}</p>
          <p><strong>Problem</strong>{project.problem}</p>
          <p><strong>Approach</strong>{project.approach}</p>
          <StackTags project={project} />
          <div className="project-foot">
            <Dialog onOpenChange={open => { if (open) setActiveId(project.id); }}>
              <DialogTrigger asChild><Button variant="cyberOutline" aria-label={`Explore project: ${project.name}`}>Explore project <ArrowUpRight size={16} /></Button></DialogTrigger>
              <DialogContent className={`project-dialog project-${project.id}`}>
                <DialogHeader><span className="mono-label project-status">{project.status}</span><DialogTitle>{project.name}</DialogTitle><DialogDescription>{project.domain}. Implementation notes and limitations.</DialogDescription></DialogHeader>
                <section><h3>Overview</h3><p>{project.overview}</p></section>
                <section><h3>Architecture</h3><p>{project.architecture}</p><StackTags project={project} /></section>
                <section><h3>Current evidence</h3><ul>{project.progress.map(line => <li key={line}>{line}</li>)}</ul></section>
                <section><h3>Next milestones</h3><ul>{project.next.map(line => <li key={line}>{line}</li>)}</ul></section>
                <section><h3>Source</h3>{project.links.length ? <div className="project-links">{project.links.map(link => <Button key={link.href} variant="cyberOutline" asChild><a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={16} /></a></Button>)}</div> : <p>Public repository not yet linked. No live deployment or completed implementation is claimed.</p>}</section>
              </DialogContent>
            </Dialog>
            {project.links[0] && <a className="text-link project-source-link" href={project.links[0].href} target="_blank" rel="noopener noreferrer">SOURCE <ArrowUpRight size={14} /></a>}
          </div>
        </article>;
      })}
    </div>
    <section className="build-roadmap" aria-labelledby="build-status-title">
      <div className="roadmap-heading"><div><span className="mono-label">EVIDENCE-LED DEVELOPMENT / NO COMPLETION PERCENTAGES</span><h3 id="build-status-title">Build status & roadmap</h3></div><p>Select a project and expand a milestone.</p></div>
      <div role="group" aria-label="Select project roadmap" className="project-selector">{projects.map(project => <Button key={project.id} variant={activeId === project.id ? "cyber" : "cyberOutline"} aria-pressed={activeId === project.id} aria-controls="active-roadmap" onClick={() => setActiveId(project.id)}>{project.name}</Button>)}</div>
      {activeProject && <div id="active-roadmap" className="active-roadmap"><p className="roadmap-current" role="status">{activeProject.name} — {activeProject.status}</p><div className="milestone-list">{activeProject.milestones.map(milestone => <details key={`${activeProject.id}-${milestone.label}`}><summary><span>{milestone.label}</span><span className={`milestone-state state-${milestone.state.toLowerCase().replaceAll(" ", "-")}`}>{milestone.state}</span></summary><p>{milestone.detail}</p></details>)}</div></div>}
    </section>
  </div>;
}
