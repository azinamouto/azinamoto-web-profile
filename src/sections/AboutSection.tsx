import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/ui/Reveal';
import portrait from '../../assets/me.jpg';
import logo from '../../assets/ALZA.png';
import logoSmall from '../../assets/alza-small.webp';

export function AboutSection() {
  return (
    <section className="wrap section" id="about">
      <Reveal className="split bio">
        <h2>About me<span className="period">.</span></h2>
        <img src={portrait} alt={PROFILE.fullName} width="640" height="605" loading="lazy" />
        <div>
          <p className="statement">I’m AJ, a full-stack engineer from <strong>Talibon, Bohol.</strong> I like figuring out how information moves between people, from the first form they fill in to the report they need at the end.</p>
          <p className="copy">I’m in my third year studying Information Systems at {PROFILE.institution} My work spans interface design, APIs, relational databases and security testing.</p>
        </div>
      </Reveal>
      <Reveal className="split company">
        <img src={logo} srcSet={logoSmall + ' 620w, ' + logo + ' 1672w'}
          sizes="(max-width: 720px) 89vw, (max-width: 1600px) 32vw, 490px"
          width="1672" height="941" loading="lazy" alt="ALZA" />
        <div id="alza">
          <p className="eyebrow">Founder &amp; CTO</p>
          <h3>{PROFILE.company}</h3>
          <p className="copy">I lead technical planning and software architecture at ALZA. We work with local offices to move reporting, document routing and public services online.</p>
          <a className="pill mt-6" href="https://alza-official.vercel.app/" target="_blank" rel="noopener noreferrer">
            Have a talk with my team <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
