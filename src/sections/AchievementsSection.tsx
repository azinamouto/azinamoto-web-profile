import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import showcase from '../../assets/DICT.jpg';
import launch from '../../assets/IntraOffice02.jpg';

export function AchievementsSection() {
  return (
    <section id="achievements" className="band">
      <div className="wrap section">
        <Reveal className="section-head"><h2>Achievements<span className="period">.</span></h2></Reveal>
        <div className="events">
          <Reveal>
            <figure>
              <div className="photo"><img src={showcase} width="2048" height="1536" alt="Participants at the DICT Startup Grant showcase" loading="lazy" /></div>
              <figcaption>
                <h3>DICT Startup Grant showcase</h3>
                <p className="copy">Our team at ALZA presented three projects at the technology showcase — <strong>Bohol Terminal Express</strong>, <strong>Pagalantawon</strong> and <strong>SUGO App</strong>.</p>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={.09}>
            <figure>
              <div className="photo"><img src={launch} width="2048" height="1536" alt="The portal launch team with municipal staff in Talibon" loading="lazy" /></div>
              <figcaption>
                <h3>One Talibon launch</h3>
                <p className="copy">We launched the intra-office portal with the municipal government of Talibon. I worked on the interface staff use to coordinate across offices.</p>
                <Link className="text-link" to="/projects/one-talibon">View project <ArrowUpRight size={18} /></Link>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
