import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TECH_DOMAINS } from '../data/profile';
import { ALL_PROJECTS } from '../data/projects';
import { Reveal } from '../components/ui/Reveal';

const SkillsCloud = lazy(() => import('../components/diagrams/SkillsCloud').then(m => ({ default: m.SkillsCloud })));
const ProjectConstellation = lazy(() => import('../components/diagrams/ProjectConstellation').then(m => ({ default: m.ProjectConstellation })));
const views = ['List', 'Skills cloud', 'Project map'];

export function TechMatrixSection() {
  const [view, setView] = useState(views[0]);
  const [tech, setTech] = useState('');
  const projects = ALL_PROJECTS.filter(p => p.technologies.some(t => t.toLowerCase() === tech.toLowerCase()));

  return (
    <section id="technologies" className="wrap section ruled">
      <Reveal className="section-head">
        <h2>Technologies<span className="period">.</span></h2>
        <div className="choices">
          {views.map(name => <button key={name} aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
        </div>
      </Reveal>
      <div key={view} className="view">
        <Suspense fallback={<p role="status">Loading diagram…</p>}>
          {view === 'Skills cloud' && <SkillsCloud />}
          {view === 'Project map' && <ProjectConstellation />}
        </Suspense>
        {view === 'List' && TECH_DOMAINS.map(domain => (
          <Reveal key={domain.domain} className="tech-row">
            <h3>{domain.domain}</h3>
            <div>
              <div className="tools">
                {domain.items.map(item => (
                  <button key={item.name} aria-pressed={tech === item.name}
                    onClick={() => setTech(tech === item.name ? '' : item.name)}>{item.name}</button>
                ))}
              </div>
              {domain.items.some(t => t.name === tech) && (
                <div className="view results" key={tech}>
                  {projects.length ? projects.map(p => <Link key={p.id} className="text-link" to={'/projects/' + p.slug}>{p.name}<ArrowUpRight size={15} /></Link>)
                    : <p>No listed projects use {tech}.</p>}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
