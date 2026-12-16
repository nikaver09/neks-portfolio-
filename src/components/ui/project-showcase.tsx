import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import './project-showcase.css';

interface Project {
  title: string;
  description: string;
  year: string;
  link: string;
  source: string;
  image: string;
  category: string;
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  const point = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const hide = () => {
    setActive(null);
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  };
  useEffect(() => {
    const hidePreview = () => {
      setActive(null);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    window.addEventListener('scroll', hidePreview, { passive: true });
    window.addEventListener('resize', hidePreview);
    media.addEventListener('change', hidePreview);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      window.removeEventListener('scroll', hidePreview);
      window.removeEventListener('resize', hidePreview);
      media.removeEventListener('change', hidePreview);
    };
  }, []);

  const follow = (event: PointerEvent<HTMLElement>, index: number) => {
    if (event.pointerType !== 'mouse' || !matchMedia('(min-width: 901px) and (hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const node = preview.current;
    if (!node) return;
    const width = node.offsetWidth;
    const height = node.offsetHeight;
    point.current = {
      x: Math.max(16, Math.min(innerWidth - width - 16, event.clientX + 28)),
      y: Math.max(16, Math.min(innerHeight - height - 16, event.clientY - height / 2)),
    };
    if (active === null) {
      current.current = { ...point.current };
      node.style.transform = `translate3d(${current.current.x}px,${current.current.y}px,0)`;
    }
    setActive(index);
    if (frame.current !== null) return;
    const animate = () => {
      const next = current.current;
      next.x += (point.current.x - next.x) * .16;
      next.y += (point.current.y - next.y) * .16;
      node.style.transform = `translate3d(${next.x}px,${next.y}px,0)`;
      if (Math.abs(point.current.x - next.x) + Math.abs(point.current.y - next.y) > .2) frame.current = requestAnimationFrame(animate);
      else frame.current = null;
    };
    frame.current = requestAnimationFrame(animate);
  };

  return <section id="projects" className="ed-band project-showcase" aria-labelledby="projects-title">
    <div className="ed-label" data-rev><span>SELECTED WORK</span><span aria-hidden="true">＋</span></div>
    <div className="ed-heading"><h2 id="projects-title" data-rev>IDEAS, MADE REAL.</h2><span className="ed-mono">FOUR SELECTED PROJECTS</span></div>
    <div className="project-showcase__list" onPointerLeave={hide} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) hide(); }}>
      {projects.map((project, index) => <article key={project.title} className="project-showcase__row" data-rev style={{ '--d': `${index * 65}ms` } as React.CSSProperties} onPointerMove={event => follow(event, index)} onFocus={hide}>
        <div className="project-showcase__details">
          <a className="project-showcase__main" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live project (new tab)`}>
            <div className="project-showcase__title"><h3>{project.title}</h3><ArrowUpRight size={22} aria-hidden="true" /></div>
            <p>{project.description}</p>
          </a>
          <div className="project-showcase__meta"><span>{project.category}</span><a href={project.source} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source code (new tab)`}>SOURCE CODE <ArrowUpRight size={12} aria-hidden="true" /></a></div>
        </div>
        <span className="project-showcase__year">{project.year}</span>
        <a className="project-showcase__inline" href={project.link} target="_blank" rel="noreferrer" tabIndex={-1} aria-label={`Open ${project.title}`}><img src={project.image} alt={`${project.title} application preview`} width="1366" height="641" loading="lazy" decoding="async" /></a>
      </article>)}
    </div>
    <div ref={preview} className={`project-showcase__preview${active !== null ? ' is-visible' : ''}`} aria-hidden="true"><div className="project-showcase__preview-inner">{projects.map((project, index) => <img key={project.title} src={project.image} alt="" className={active === index ? 'is-active' : ''} decoding="async" />)}</div></div>
    <div className="project-showcase__footer"><a href="https://github.com/nikaver09" className="ed-text-link" target="_blank" rel="noreferrer">MORE ON GITHUB ↗</a></div>
  </section>;
}
