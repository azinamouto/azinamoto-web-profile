import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="page wrap section">
      <p className="eyebrow">404</p>
      <h1 className="page-title my-8">Page not found<span className="period">.</span></h1>
      <Link to="/" className="pill"><ArrowLeft size={18} /> Back home</Link>
      <Link to="/projects" className="text-link ml-6">All projects</Link>
    </main>
  );
}
