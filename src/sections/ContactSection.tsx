import { useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/ui/Reveal';

export function ContactSection() {
  const [status, setStatus] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus('Copied');
    } catch {
      setStatus('Select the address to copy it manually.');
    }
    setTimeout(() => setStatus(''), 3000);
  }
  return (
    <section id="contact" className="band">
      <Reveal className="wrap section contact">
        <div>
          <h2>Let’s talk<span className="period">.</span></h2>
          <div className="address">
            <a href={'mailto:' + PROFILE.email}>{PROFILE.email} <ArrowUpRight /></a>
            <button className="icon" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
              {status === 'Copied' ? <Check size={19} /> : <Copy size={19} />}
            </button>
          </div>
          <span role="status">{status}</span>
        </div>
        <p><span lang="ja">{PROFILE.signatureJp}</span>{PROFILE.signatureEn}</p>
      </Reveal>
    </section>
  );
}
