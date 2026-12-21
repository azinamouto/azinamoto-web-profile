import { ArrowUp, Search, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../../data/profile';

interface FooterProps {
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}

export function Footer({ onOpenCommandPalette, onOpenTerminal }: FooterProps) {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} {PROFILE.fullName}</span>
      <Link to="/projects">Projects</Link>
      <Link to="/archive">Archive</Link>
      <button onClick={onOpenCommandPalette} title="Search (Ctrl or Cmd + K)"><Search size={16} /> Search</button>
      <button onClick={onOpenTerminal}><Terminal size={16} /> Terminal</button>
      <button onClick={() => window.scrollTo({ top: 0 })}>Back to top <ArrowUp size={16} /></button>
    </footer>
  );
}
