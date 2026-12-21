import { useRef } from 'react';
import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import landscape from '../../assets/fuji.webp';

export function HeroSection() {
  const hero = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '23%']);
  const zoom = useTransform(scrollYProgress, [0, 1], [1.035, 1.12]);
  const x = useSpring(0, { stiffness: 65, damping: 19 });
  const y = useSpring(0, { stiffness: 65, damping: 19 });

  return (
    <section id="home" className="hero" ref={hero}
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set((0.5 - event.clientX / bounds.width) * Math.min(24, bounds.width * .016));
        y.set((0.5 - (event.clientY - bounds.top) / bounds.height) * 12);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <div className="wrap">
        <div className="intro">
          <p className="eyebrow">Full-stack engineer</p>
          <h1><span>{PROFILE.displayName}</span> <span>Josol<span className="period">.</span></span></h1>
          <p className="lead">
            Founder &amp; CTO at <Link to="/#alza">{PROFILE.company}</Link>.
            Based in Bohol, Philippines, I build local government software and developer tools.
          </p>
          <div className="hero-links">
            <Link className="pill" to="/#work">View my work <ArrowDown size={18} /></Link>
            <a className="text-link" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              <Github size={20} /> GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
      <motion.div className="landscape" style={reduced ? {} : { y: drift, scale: zoom }}>
        <motion.img src={landscape} style={reduced ? {} : { x, y }} alt="" width="1536" height="1024" fetchPriority="high" />
      </motion.div>
    </section>
  );
}
