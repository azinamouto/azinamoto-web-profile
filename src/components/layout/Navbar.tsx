import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Moon, Sun, Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import logo from '../../../assets/alza-small.webp';

const sections = ['Home', 'Work', 'Achievements', 'About'];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('home');
  const menu = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (expanded) links.current?.querySelector('a')?.focus({ preventScroll: true });
  }, [expanded]);

  useEffect(() => {
    setExpanded(false);
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: location.pathname === '/' ? 'auto' : 'instant' });
  }, [location]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActive('work');
      return;
    }
    document.title = 'AJ Rienze Josol — Full-Stack Engineer';
    const anchors = [...sections, 'lab', 'technologies', 'contact'].map(label => document.getElementById(label.toLowerCase()));
    const update = () => {
      const current = anchors.filter(el => el && el.getBoundingClientRect().top <= 140).pop();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? 'contact' : current?.id ?? 'home');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [location.pathname]);

  return (
    <header className="masthead" onKeyDown={event => {
      if (event.key === 'Escape' && expanded) {
        setExpanded(false);
        menu.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
    }}>
      <div className="wrap topbar">
        <Link className="brand" to="/" aria-label="AJ Rienze home">
          <span className="mark"><img src={logo} alt="" /></span>
          AJ Rienze
        </Link>
        <nav ref={links} id="navigation" className={expanded ? 'links open' : 'links'} aria-label="Main">
          {sections.map(label => {
            const id = label.toLowerCase();
            return <Link key={id} to={id === 'home' ? '/' : '/#' + id}
              aria-current={active === id ? 'location' : undefined}>{label}</Link>;
          })}
        </nav>
        <div className="actions">
          <button className="icon" onClick={toggleTheme} aria-label={theme === 'light' ? 'Use dark theme' : 'Use light theme'}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <Link to="/#contact" className="pill" aria-current={active === 'contact' ? 'location' : undefined}>Let’s talk <ArrowUpRight size={17} /></Link>
          <button className="icon menu" aria-label="Menu" aria-controls="navigation" aria-expanded={expanded}
            ref={menu} onClick={() => setExpanded(!expanded)}>
            {expanded ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
