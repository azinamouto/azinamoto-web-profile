import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/projects';
import { Reveal } from '../components/ui/Reveal';

const showcases = [
  { slug: 'one-talibon', title: 'One Talibon', type: 'Municipal workspace' },
  { slug: 'tagad', title: 'TAGAD', type: 'Data & transparency' },
  { slug: 'talgov', title: 'TALGov', type: 'Public services' },
];

export function FeaturedWorkSection() {
  return (
    <section id="work" className="wrap section">
      <Reveal className="section-head">
        <h2>Selected work<span className="period">.</span></h2>
        <Link to="/projects" className="text-link">All projects <ArrowUpRight size={19} /></Link>
      </Reveal>
      {showcases.map(({ slug, title, type }, index) => {
        const project = FEATURED_PROJECTS.find(item => item.slug === slug);
        if (!project?.preview) return null;
        return (
          <Reveal key={slug}>
            <Link to={'/projects/' + slug} className="showcase">
              <div className="preview">
                <img {...project.preview} loading="lazy" />
              </div>
              <div>
                <p className="caption"><span>0{index + 1}</span> / {type}</p>
                <h3>{title}</h3>
                <p className="copy">{project.summary}</p>
                <span className="text-link">View project <ArrowUpRight size={18} /></span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </section>
  );
}
