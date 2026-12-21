import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_PROJECTS } from '../data/projects';
import { EngineeringDomain } from '../types/portfolio';
import { Search, ArrowUpRight, Github } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';

const domains: (EngineeringDomain | 'All')[] = ['All', 'Architecture', 'Frontend', 'Backend', 'Data', 'Security'];

export function ProjectsIndexPage({ archive = false }: { archive?: boolean }) {
  const [domain, setDomain] = useState<EngineeringDomain | 'All'>('All');
  const [query, setQuery] = useState('');
  const title = archive ? 'Archive' : 'All projects';

  useEffect(() => {
    document.title = title + ' — AJ Rienze Josol';
  }, [title]);

  const filtered = ALL_PROJECTS.filter(p =>
    (domain === 'All' || p.domains.includes(domain)) &&
    [p.name, p.category, p.year, p.summary, ...p.technologies].join(' ').toLowerCase().includes(query.toLowerCase().trim())
  );
  if (archive) filtered.sort((a, b) => (b.year ?? '').localeCompare(a.year ?? ''));
  else filtered.sort((a, b) => Number(!!b.preview) - Number(!!a.preview));

  return (
    <main className="page wrap section">
      <div className="section-head">
        <h1 className="page-title">{title}<span className="period">.</span></h1>
        <Link className="text-link" to={archive ? '/projects' : '/archive'}>
          {archive ? 'All projects' : 'Archive'} <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="filters">
        {!archive && <div className="choices">
          {domains.map(d => <button key={d} aria-pressed={domain === d} onClick={() => setDomain(d)}>{d}</button>)}
        </div>}
        <label className="search">
          <Search size={18} />
          <input type="search" aria-label="Search projects" placeholder="Project, technology or year" value={query} onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      {filtered.length === 0 && <p role="status" className="copy">No matching projects. <button className="underline" onClick={() => {setQuery(''); setDomain('All');}}>Reset filters</button></p>}
      {filtered.map(p => (
        <Reveal key={p.id} className="directory-row">
          <Link className={archive ? 'entry compact' : 'entry'} to={'/projects/' + p.slug}>
            {archive && <span className="year">{p.year}</span>}
            <div>
              <span className="category">{p.category}</span>
              <h2 className="row-title">{p.name}</h2>
              <span className="category">{p.statusLabel}</span>
            </div>
            <div className="entry-copy">
              {!archive && <p>{p.summary}</p>}
              <span>{p.technologies.join(' · ')}</span>
            </div>
            {!archive && p.preview && <img src={p.preview.src} alt={p.preview.alt} loading="lazy" />}
            <ArrowUpRight size={22} />
          </Link>
          {p.repositoryUrl && <a href={p.repositoryUrl} className="icon" target="_blank" rel="noreferrer" aria-label={p.name + ' on GitHub'}><Github size={19} /></a>}
        </Reveal>
      ))}
    </main>
  );
}
