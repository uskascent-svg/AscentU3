import { ArrowUpRight, ShieldCheck, Recycle, Fingerprint, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { projects, type PortfolioProject } from '@/lib/portfolio-data';

function getProjectLinks(project: PortfolioProject) {
  const github = project.links.find(link => /github/i.test(link.label) || /github\\.com/i.test(link.href));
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

function StackTags({ project }: { project: PortfolioProject }) {
  return <div className="project-stack">
    <div><h4>Technology stack</h4><div className="tags">{project.implemented.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div>
  </div>;
}

const featuredProjectIds = ['ascent-safety', 'stegosafety', 'e-cycle'];
const liveProjects = featuredProjectIds.map(id => projects.find(project => project.id === id)).filter((project): project is PortfolioProject => Boolean(project));

export function ProjectShowcase() {
  return <div className="project-showcase">
    <p className="showcase-intro">Selected applications built across cybersecurity, applied cryptography and sustainable technology.</p>
    <div className="projects-grid featured-two">{liveProjects.map((project, index) => {
      const Icon = project.id === 'ascent-safety' ? ShieldCheck : project.id === 'e-cycle' ? Recycle : Fingerprint;
      const quickStack = project.implemented.slice(0, 4);
      return <article id={`project-${project.id}`} className={`project project-${project.id} project-compact`} key={project.id} aria-labelledby={`title-${project.id}`}>
        <div className="project-compact-mark" aria-hidden="true"><Icon size={25} strokeWidth={1.35} /><span className="mono-label">0{index + 1} / SELECTED BUILD</span></div>
        <div className="project-domain mono-label">{project.domain}</div>
        <h3 id={`title-${project.id}`}>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-quick-stack" aria-label="Key technologies">{quickStack.map(tag => <span className="project-tech-chip" key={tag}>{tag}</span>)}</div>
        <ProjectLinks project={project} compact />
        <div className="project-foot"><Dialog>
          <DialogTrigger asChild><Button variant="cyberOutline" aria-label={`Explore project: ${project.name}`}>Explore project <ArrowUpRight size={16} /></Button></DialogTrigger>
          <DialogContent className={`project-dialog project-${project.id}`}>
            <DialogHeader>
              <span className="mono-label project-dialog-kicker">{project.domain}</span>
              <DialogTitle>{project.name}</DialogTitle>
              <DialogDescription>{project.description}</DialogDescription>
            </DialogHeader>
            <section><h3>01 / Overview</h3><p>{project.overview}</p></section>
            <section><h3>02 / Purpose</h3><p>{project.problem}</p></section>
            <section><h3>03 / Core approach</h3><p>{project.approach}</p></section>
            <section><h3>04 / Architecture</h3><p>{project.architecture}</p></section>
            <section><h3>05 / Technology</h3><StackTags project={project} /></section>
            <section><h3>06 / Project links</h3><ProjectLinks project={project} /></section>
          </DialogContent>
        </Dialog></div>
      </article>;
    })}</div>
  </div>;
}
