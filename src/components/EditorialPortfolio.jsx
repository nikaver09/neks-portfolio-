import { useEffect, useRef, useState } from 'react';
import Contact from './Contact';
import Navbar from './Navbar';

const projects = [
  ['Cookbot AI', 'AI PRODUCT', 'Ingredients into ideas. A smarter way to decide what’s cooking.', 'https://cookbot-ai.vercel.app/', 'Cookbot-AI'],
  ['E-Jeepney System', 'MOBILITY', 'Connecting routes, real-time information, and everyday journeys.', 'https://e-jeepney-system.vercel.app', 'E-jeepney-system'],
  ['Soundscape IoT', 'CONNECTED SYSTEMS', 'Listening to environments. Turning live signals into useful action.', 'https://soundscape-iotsystem.vercel.app/', 'soundscape-Iotsystem'],
  ['Stock Logger', 'OPERATIONS', 'A focused workspace for inventory, movements, and the details that count.', 'https://stock-logger.vercel.app/', 'Stock-logger'],
];
const chapters = [
  ['01 / INTERFACE', 'Make it clear.', 'React · Next.js · TypeScript · Tailwind CSS'],
  ['02 / ENGINEERING', 'Make it work.', 'Node.js · Python · PostgreSQL · REST APIs'],
  ['03 / DELIVERY', 'Make it matter.', 'Git · Vercel · Docker · Figma'],
];
const phases = ['Defining the problem', 'Designing the experience', 'Building the system', 'Ready for the next idea'];
function Words({ children }) {
  return children.split(' ').map((word, i) => <span className="ed-word" data-rev style={{ '--d': `${i * 38}ms` }} key={`${word}-${i}`}>{word}{' '}</span>);
}
function Label({ children, number }) {
  return <div className="ed-label" data-rev><span>{number} / {children}</span><span aria-hidden="true">＋</span></div>;
}
function Plate({ variant = 0, kind = 'plate' }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let frame;
    let visible = true;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0;
    const size = () => {
      const box = canvas.getBoundingClientRect();
      width = box.width; height = box.height;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * dpr; canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (time = 0) => {
      if (visible) {
        ctx.clearRect(0, 0, width, height);
        const t = media.matches ? 0 : time / 2200;
        ctx.lineWidth = 1;
        if (kind === 'soil') {
          for (let y = 0; y < height; y += 26) for (let x = 0; x < width; x += 26) {
            ctx.strokeStyle = `rgba(255,255,255,${.05 + .13 * (1 + Math.sin(x + y)) / 2})`;
            const offset = Math.sin(t + x * .02 + y * .015) * 7;
            ctx.beginPath(); ctx.moveTo(x + offset, y); ctx.lineTo(x + offset + 7, y + 11); ctx.stroke();
          }
        } else if (kind === 'contour') {
          ctx.strokeStyle = 'rgba(0,0,0,.14)';
          for (let row = 0; row < 22; row++) {
            ctx.beginPath();
            for (let x = 0; x <= width; x += 6) {
              const y = height * .18 + row * height * .028 + Math.sin(x / width * 6 + row * .13 + t * .15) * height * .13 + Math.sin(x / width * 12 + row * .08) * 20;
              if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        } else {
          ctx.strokeStyle = '#171717';
          const cx = width / 2, cy = height / 2;
          for (let i = 0; i < 35; i++) {
            ctx.beginPath();
            const radius = Math.min(width, height) * (.12 + i * .008);
            ctx.ellipse(cx + Math.sin(i * .16 + variant) * width * .07, cy, radius * (variant % 2 ? .7 : 1), radius, i * .045 + variant, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.fillStyle = '#171717'; ctx.fillRect(cx - 3, cy - 3, 6, 6);
        }
      }
      if (!media.matches && kind !== 'plate') frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => { size(); if (media.matches || kind === 'plate') draw(); });
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    const restart = () => { cancelAnimationFrame(frame); draw(); };
    resize.observe(canvas); observer.observe(canvas); media.addEventListener('change', restart);
    size(); draw();
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); media.removeEventListener('change', restart); };
  }, [kind, variant]);
  return <canvas ref={ref} className={`ed-canvas ed-canvas--${kind}`} aria-hidden="true" />;
}

export default function EditorialPortfolio({ onCertificates }) {
  const root = useRef(null);
  const [phase, setPhase] = useState(0);
  const [chapter, setChapter] = useState(0);
  useEffect(() => {
    const el = root.current;
    const css = document.documentElement.style;
    const stages = [...el.querySelectorAll('.ed-stage')];
    const track = el.querySelector('.ed-track');
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, overflow = 0, lastPhase = -1, lastChapter = -1;
    const clamp = n => Math.min(1, Math.max(0, n));
    const set = (key, value) => css.setProperty(`--${key}`, value);
    const update = () => {
      frame = 0;
      const p = stages.map(stage => { const r = stage.getBoundingClientRect(); return media.matches ? 1 : clamp(-r.top / Math.max(1, r.height - innerHeight)); });
      set('hero-type-y', `${-90 * p[0]}px`); set('hero-type-scale', 1 - .26 * p[0]); set('hero-type-alpha', 1 - clamp(p[0] * 1.5));
      set('manifesto-wipe', `${clamp(p[1] * 1.4) * 100}%`); set('manifesto-scale', 1 + .05 * p[1]);
      set('rail-x', `${-overflow * p[2]}px`); set('rail-progress', p[2]);
      set('packet-alpha', clamp(p[3] * 5)); set('packet-enter', `${38 * (1 - clamp(p[3] * 4))}px`); set('packet-scale', .78 + .22 * clamp(p[3] * 3));
      set('packet-cut', clamp((p[3] - .8) * 5)); set('packet-meter', p[3]); set('packet-copy-x', `${-16 * p[3]}px`);
      set('season-y', `${-4 + p[4] * 8}%`); set('season-scale', 1.1 - .045 * p[4]);
      const nextPhase = Math.min(3, Math.floor(p[3] * 4));
      const nextChapter = Math.min(2, Math.floor(p[4] * 3));
      if (nextPhase !== lastPhase) { lastPhase = nextPhase; setPhase(nextPhase); }
      if (nextChapter !== lastChapter) { lastChapter = nextChapter; setChapter(nextChapter); }
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    const sync = () => { overflow = Math.max(0, track.scrollWidth - document.documentElement.clientWidth); request(); };
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('ed-visible'); reveal.unobserve(entry.target); }
    }), { threshold: .12 });
    el.querySelectorAll('[data-rev]').forEach(item => reveal.observe(item));
    const resize = new ResizeObserver(sync); resize.observe(track);
    window.addEventListener('scroll', request, { passive: true }); window.addEventListener('resize', sync); media.addEventListener('change', sync);
    sync();
    return () => { cancelAnimationFrame(frame); reveal.disconnect(); resize.disconnect(); window.removeEventListener('scroll', request); window.removeEventListener('resize', sync); media.removeEventListener('change', sync); };
  }, []);
  return <div className="editorial" ref={root}>
    <a className="ed-skip" href="#about">Skip to content</a>
    <Navbar onNavigateToCertificates={onCertificates} />
    <main>
      <section id="hero" className="ed-stage ed-hero"><div className="ed-pin ed-dark">
        <Plate kind="soil" />
        <div className="ed-poster"><h1><span className="ed-poster-first">NICOS</span><span className="ed-poster-last">AVERGONZADO.</span></h1><div className="ed-hero-intro"><p>Full-stack developer.<br />From a first idea to the final detail.</p><a className="ed-button" href="#projects">EXPLORE MY WORK <span>↗</span></a></div></div>
        <div className="ed-hero-bottom ed-mono"><a href="#about">SCROLL TO DISCOVER ↓</a></div>
      </div></section>
      <section id="about" className="ed-stage ed-manifesto"><div className="ed-pin">
        <Label number="01">THE APPROACH</Label>
        <div className="ed-manifesto-layout"><span className="ed-mono">LESS NOISE.<br />MORE INTENTION.</span><div><div className="ed-statement"><h2><Words>I turn ambitious ideas into focused, human-centred software.</Words></h2><div className="ed-statement-ink" aria-hidden="true"><Words>I turn ambitious ideas into focused, human-centred software.</Words></div></div><p className="ed-body" data-rev>I’m NK. I work across product thinking, interface design, and implementation — bringing the same care to the first wireframe and the final production detail.</p><a className="ed-text-link" href="mailto:nkavs777@gmail.com?subject=CV%20request">REQUEST MY CV ↗</a></div></div>
        <div className="ed-section-foot ed-mono"><span>CLARITY OVER CLUTTER</span><span>BUILT WITH INTENT.</span></div>
      </div></section>
      <section id="projects" className="ed-stage ed-work"><div className="ed-pin">
        <Label number="02">SELECTED WORK</Label><div className="ed-heading"><h2><Words>IDEAS, MADE REAL.</Words></h2><span className="ed-mono">SCROLL TO EXPLORE →<br />FOUR SELECTED PROJECTS</span></div>
        <div className="ed-track">{projects.map(([title, type, desc, live, repo], i) => <article className="ed-project" key={title} data-rev style={{ '--d': `${i * 70}ms` }}><div className="ed-project-plate"><span className="ed-mono">PLATE / 0{i + 1}</span><Plate variant={i} /><span className="ed-plate-mark">＋</span></div><div className="ed-project-copy"><div className="ed-project-meta ed-mono" data-rev><span>{type}</span><span>2025</span></div><h3 data-rev>{title}</h3><p data-rev>{desc}</p><div className="ed-project-links ed-mono"><a href={live} target="_blank" rel="noreferrer">LIVE PROJECT ↗</a><a href={`https://github.com/nikaver09/${repo}`} target="_blank" rel="noreferrer">SOURCE ↗</a></div></div></article>)}</div>
        <div className="ed-rail-footer"><div className="ed-meter"><span /></div><a className="ed-mono" href="https://github.com/nikaver09" target="_blank" rel="noreferrer">MORE ON GITHUB ↗</a></div>
      </div></section>
      <section id="process" className="ed-stage ed-process"><div className="ed-pin ed-dark">
        <Label number="03">FROM IDEA TO INTERFACE</Label><div className="ed-process-layout"><div className="ed-process-copy"><h2><Words>GOOD WORK. EVERY LAYER.</Words></h2><p>Behind every finished screen is a series of considered decisions. Here’s how the pieces come together.</p><ol className="ed-cues">{['Understand the problem', 'Design with purpose', 'Build with care', 'Refine & deliver'].map((cue, i) => <li data-rev className={i <= phase ? 'is-active' : ''} key={cue}><span className="ed-mono">0{i + 1}</span>{cue}<span aria-hidden="true">{i <= phase ? '↗' : '—'}</span></li>)}</ol><p className="ed-mono ed-status" aria-live="polite">{phases[phase]} / 0{phase + 1}</p></div>
        <div className="ed-packet"><div className="ed-mono ed-packet-top"><span>NK / DEVELOPMENT NOTES</span><span>001</span></div><h3>BUILT WITH<br />INTENTION.</h3><Plate variant={4} /><div className="ed-packet-rows">{[['FOUNDATION', phase >= 1 ? 'PURPOSE FIRST' : 'PENDING'], ['EXECUTION', phase >= 2 ? 'DESIGN + CODE' : 'PENDING'], ['NEXT STEP', phase >= 3 ? 'LET’S BUILD' : 'IN PROGRESS']].map(([key, value]) => <div className="ed-mono" data-rev key={key}><span>{key}</span><span>{value}</span></div>)}</div><div className="ed-perforation" /><div className="ed-packet-meter" /></div></div>
      </div></section>
      <section id="skills" className="ed-stage ed-season"><div className="ed-pin"><Plate kind="contour" /><Label number="04">THE TOOLKIT</Label><div className="ed-season-content"><p className="ed-mono">A FULL-STACK PERSPECTIVE</p><h2><Words>DESIGNED TO DELIVER.</Words></h2><div className="ed-chapters">{chapters.map(([label, title, copy], i) => <article data-rev className={chapter === i ? 'is-active' : ''} key={label}><span className="ed-mono">{label}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></div></section>
      <section id="experience" className="ed-band"><Label number="05">EXPERIENCE</Label><div className="ed-heading"><h2><Words>WORK IN PROGRESS.</Words></h2><p>A few roles and environments<br />that have shaped my work.</p></div><div className="ed-experience">{[['Senior Frontend Developer', 'TechCorp Inc.', '2023 — Present', 'React · TypeScript · AWS'], ['Full-Stack Developer', 'StartupXYZ', '2022 — 2023', 'Node.js · PostgreSQL · Docker'], ['Frontend Developer', 'Digital Agency', '2021 — 2022', 'React · Tailwind · Figma'], ['App Developer', 'Independent', '2023 — Present', 'React Native · Expo · Firebase']].map(([role, company, date, stack], i) => <article data-rev key={role}><span className="ed-mono">0{i + 1}</span><h3>{role}<small>{company}</small></h3><p>{stack}</p><span className="ed-mono">{date}</span></article>)}</div></section>
      <section className="ed-band ed-faq"><Label number="06">A FEW DETAILS</Label><div className="ed-faq-layout"><h2><Words>GOOD QUESTIONS.</Words></h2><div>{[['What do you build?', 'Responsive interfaces, full-stack applications, and practical digital tools. My work connects the experience people see with the systems behind it.'], ['How do you approach a project?', 'I start with the problem and the people using the product, then move through design, implementation, and refinement.'], ['Can we work together remotely?', 'Yes. I’m based in the Philippines and open to remote collaboration. Send me an email with your project or role.'], ['Where can I see your credentials?', 'Explore my certificates for details on networking, cybersecurity, and database learning.']].map(([question, answer], i) => <details key={question} data-rev><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p>{i === 3 && <button className="ed-text-link" onClick={onCertificates}>VIEW CERTIFICATES ↗</button>}</details>)}</div></div></section>
      <Contact />
    </main>
    <footer className="ed-footer ed-dark"><div className="ed-footer-top ed-mono"><a href="mailto:nkavs777@gmail.com">LET’S MAKE SOMETHING MATTER ↗</a><a href="#hero">BACK TO TOP ↑</a></div><p className="ed-footer-word" data-rev>LET’S BUILD.</p><div className="ed-footer-bottom ed-mono"><span>© {new Date().getFullYear()} NICOS AVERGONZADO</span><span>BUILT WITH INTENTION.</span><div><a href="https://github.com/nikaver09" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/nkewi-undefined-1096ba413/" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div></div></footer>
  </div>;
}
