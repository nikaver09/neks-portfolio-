import { useEffect, useRef, useState } from 'react';
import './Navbar.css';

const links = [
  ['About', '#about'], ['Work', '#projects'], ['Skills', '#skills'],
  ['Experience', '#experience'], ['Contact', '#contact'],
];

export default function Navbar({ onNavigateToCertificates }) {
  const header = useRef(null);
  const dialog = useRef(null);
  const toggle = useRef(null);
  const closeButton = useRef(null);
  const timer = useRef(null);
  const restoreOverflow = useRef(null);
  const closing = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    let previousY = window.scrollY;
    let distance = 0;
    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - previousY;
      if (Math.sign(delta) !== Math.sign(distance)) distance = 0;
      distance += delta;
      const node = header.current;
      node.classList.toggle('nk-nav--scrolled', y > 48);
      if (y < 120 || distance < -12) node.classList.remove('nk-nav--hidden');
      else if (distance > 18 && !dialog.current.open) node.classList.add('nk-nav--hidden');
      const total = document.documentElement.scrollHeight - innerHeight;
      node.style.setProperty('--nav-progress', total > 0 ? Math.min(1, y / total) : 0);
      previousY = y;
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      clearTimeout(timer.current);
      if (restoreOverflow.current !== null) document.body.style.setProperty('overflow', restoreOverflow.current);
      window.dispatchEvent(new CustomEvent('portfolio:menu', { detail: false }));
    };
  }, []);

  const finishClose = () => {
    dialog.current.close();
    if (restoreOverflow.current !== null) {
      document.body.style.setProperty('overflow', restoreOverflow.current);
      restoreOverflow.current = null;
    }
    window.dispatchEvent(new CustomEvent('portfolio:menu', { detail: false }));
    header.current.classList.remove('nk-nav--hidden');
    toggle.current.focus({ preventScroll: true });
    closing.current = false;
  };
  const close = (afterClose) => {
    if (closing.current || !dialog.current.open) return;
    closing.current = true;
    setOpen(false);
    timer.current = window.setTimeout(() => {
      finishClose();
      if (typeof afterClose === 'function') afterClose();
    }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600);
  };
  const show = () => {
    if (dialog.current.open || closing.current) return;
    restoreOverflow.current = document.body.style.overflow;
    document.body.style.setProperty('overflow', 'hidden');
    window.dispatchEvent(new CustomEvent('portfolio:menu', { detail: true }));
    dialog.current.showModal();
    // Commit the offscreen layer positions before starting their transitions.
    dialog.current.getBoundingClientRect();
    setOpen(true);
    closeButton.current.focus({ preventScroll: true });
  };
  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    close(() => window.dispatchEvent(new CustomEvent('portfolio:navigate', { detail: href })));
  };

  return <>
    <header ref={header} className="nk-nav">
      <a className="nk-nav__brand" href="#hero" aria-label="Nicos home">NK<span>®</span></a>
      <button ref={toggle} className="nk-menu-toggle" type="button" aria-expanded={open} aria-controls="nk-menu-dialog" aria-haspopup="dialog" onClick={show}>
        <span className="nk-menu-toggle__window"><span className="nk-menu-toggle__text"><span>Menu</span><span>Explore</span></span></span>
        <span className="nk-menu-toggle__icon" aria-hidden="true" />
      </button>
      <span className="nk-nav__progress" aria-hidden="true" />
    </header>
    <dialog ref={dialog} id="nk-menu-dialog" className={`nk-menu${open ? ' nk-menu--open' : ''}`} aria-label="Site navigation" data-lenis-prevent onCancel={event => { event.preventDefault(); close(); }}>
      <div className="nk-menu__backdrop" aria-hidden="true" onClick={() => close()} />
      <div className="nk-menu__layer nk-menu__layer--one" aria-hidden="true" />
      <div className="nk-menu__layer nk-menu__layer--two" aria-hidden="true" />
      <div className="nk-menu__panel">
        <div className="nk-menu__top"><span className="nk-menu__edition">NK / NAVIGATION</span><button ref={closeButton} className="nk-menu-toggle nk-menu-toggle--close" type="button" aria-label="Close navigation" onClick={() => close()}><span className="nk-menu-toggle__window"><span className="nk-menu-toggle__text"><span>Menu</span><span>Close</span></span></span><span className="nk-menu-toggle__icon" aria-hidden="true" /></button></div>
        <nav aria-label="Main navigation"><ol className="nk-menu__links">
          {links.map(([label, href], index) => <li key={href} style={{ '--item': index }}><a href={href} onClick={event => navigate(event, href)}><span className="nk-menu__number">0{index + 1}</span><span className="nk-menu__label">{label}</span><span className="nk-menu__arrow" aria-hidden="true">↗</span></a></li>)}
          {onNavigateToCertificates && <li style={{ '--item': 5 }}><button type="button" onClick={() => close(onNavigateToCertificates)}><span className="nk-menu__number">06</span><span className="nk-menu__label">Certificates</span><span className="nk-menu__arrow" aria-hidden="true">↗</span></button></li>}
        </ol></nav>
        <div className="nk-menu__socials"><span>ELSEWHERE</span><div><a href="https://github.com/nikaver09" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/nkewi-undefined-1096ba413/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="mailto:nkavs777@gmail.com">EMAIL ↗</a></div></div>
      </div>
    </dialog>
  </>;
}
