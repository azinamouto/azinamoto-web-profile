import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { ALL_PROJECTS } from '../data/projects';
import { ArchitectureExplorer } from '../components/diagrams/ArchitectureExplorer';
import { Reveal } from '../components/ui/Reveal';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = ALL_PROJECTS.find(p => p.slug === slug);
  useEffect(() => {
    document.title = (project?.name ?? 'Project not found') + ' — AJ Rienze Josol';
  }, [project]);
  if (!project) return <NotFoundPage />;

  return (
    <main key={slug} className="wrap page section case">
      <Link to="/projects" className="text-link"><ArrowLeft size={18} /> All projects</Link>
      <h1 className="page-title">{project.name}<span className="period">.</span></h1>
      <p className="statement">{project.summary}</p>
      <dl>
        <div><dt>Role</dt><dd>{project.role}</dd></div>
        <div><dt>Focus</dt><dd>{project.domains.join(', ')}</dd></div>
        <div><dt>{project.year}</dt><dd>{project.statusLabel}</dd></div>
        {project.repositoryUrl && <div><a className="text-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">
          <Github size={18} /> GitHub <ArrowUpRight size={16} />
        </a></div>}
        {project.liveUrl && <div><a href={project.liveUrl} className="text-link" target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16} /></a></div>}
      </dl>
      {project.preview && <img className="case-image" {...project.preview} />}
      <Reveal className="case-row"><h2>The challenge</h2><p>{project.problem ?? project.description}</p></Reveal>
      {project.approach && <Reveal className="case-row"><h2>My approach</h2><p>{project.approach}</p></Reveal>}
      <Reveal className="case-row">
        <h2>Contributions</h2>
        <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
      </Reveal>
      {project.architecture && <Reveal className="case-row">
        <h2>Architecture</h2>
        <ArchitectureExplorer architecture={project.architecture} projectName={project.name} />
      </Reveal>}
      <Reveal className="case-row"><h2>Technologies</h2><p>{project.technologies.join(' · ')}</p></Reveal>
      {!!project.limitations?.length && <Reveal className="case-row">
        <h2>Current limits</h2>
        <ul>{project.limitations.map(item => <li key={item}>{item}</li>)}</ul>
      </Reveal>}
      <Link className="pill" to="/#work">Selected work <ArrowUpRight size={18} /></Link>
    </main>
  );
}
