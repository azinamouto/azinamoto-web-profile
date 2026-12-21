import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ALL_PROJECTS } from '../data/projects';
import { Reveal } from '../components/ui/Reveal';

export function EngineeringLabSection() {
  return (
    <section id="lab" className="wrap section ruled">
      <Reveal className="section-head">
        <h2>Engineering lab<span className="period">.</span></h2>
        <Link className="text-link" to="/archive">Archive <ArrowUpRight size={18} /></Link>
      </Reveal>
      {ALL_PROJECTS.filter(p => !p.preview).slice(0, 4).map(project => (
        <Reveal key={project.id}>
          <Link className="lab-row" to={'/projects/' + project.slug}>
            <h3>{project.name}</h3>
            <span>{project.category}</span>
            <ArrowUpRight />
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
