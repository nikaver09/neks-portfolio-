import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export default function SmoothScroll({ children, enabled = true }) {
  useEffect(() => {
    if (!enabled) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis;
    let menuOpen = false;
    const handleMenu = event => {
      menuOpen = event.detail;
      if (menuOpen) lenis?.stop();
      else lenis?.start();
    };
    const handleNavigate = event => {
      const target = document.getElementById(event.detail.slice(1));
      if (!target) return;
      const focusTarget = () => {
        const hadTabindex = target.hasAttribute('tabindex');
        if (!hadTabindex) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (!hadTabindex) target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      };
      history.replaceState(null, '', event.detail);
      if (lenis) lenis.scrollTo(target, { duration: 1.2, lerp: 0, onComplete: focusTarget });
      else { target.scrollIntoView({ behavior: 'instant' }); focusTarget(); }
    };
    const syncPreference = () => {
      lenis?.destroy();
      lenis = undefined;
      if (motionPreference.matches) return;

      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        // Keep the device's native touch momentum and keyboard scrolling.
        syncTouch: false,
        wheelMultiplier: 1,
        anchors: { duration: 1.2, lerp: 0 },
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
      if (menuOpen) lenis.stop();
    };

    syncPreference();
    motionPreference.addEventListener('change', syncPreference);
    window.addEventListener('portfolio:menu', handleMenu);
    window.addEventListener('portfolio:navigate', handleNavigate);
    return () => {
      motionPreference.removeEventListener('change', syncPreference);
      window.removeEventListener('portfolio:menu', handleMenu);
      window.removeEventListener('portfolio:navigate', handleNavigate);
      lenis?.destroy();
    };
  }, [enabled]);

  return children;
}
