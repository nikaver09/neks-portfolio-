import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { resolveSectionRoute } from '../lib/section-navigation';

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
    const scrollToSection = (href, immediate = false, replace = false) => {
      const route = resolveSectionRoute(href, window.location.href);
      const target = route && document.getElementById(route.id);
      if (!target) return;
      const focusTarget = () => {
        const hadTabindex = target.hasAttribute('tabindex');
        if (!hadTabindex) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        if (!hadTabindex) target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      };
      const current = location.pathname + location.search + location.hash;
      if (current !== route.href) {
        if (replace) history.replaceState(history.state, '', route.href);
        else history.pushState(history.state, '', route.href);
      }
      if (lenis) lenis.scrollTo(target, { duration: 1.2, lerp: 0, immediate, onComplete: focusTarget });
      else { target.scrollIntoView({ behavior: 'instant' }); focusTarget(); }
    };
    const handleNavigate = event => scrollToSection(event.detail);
    const handleClick = event => {
      // Let modified clicks, external links, and the menu's own close animation work normally.
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
      const route = resolveSectionRoute(link.href, window.location.href);
      if (!route || !document.getElementById(route.id)) return;
      event.preventDefault();
      scrollToSection(link.href);
    };
    const restoreRoute = () => scrollToSection(window.location.href, true, true);
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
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
        // Section navigation uses clean URL paths instead of fragments.
        anchors: false,
        allowNestedScroll: true,
        stopInertiaOnNavigate: false,
      });
      if (menuOpen) lenis.stop();
    };

    syncPreference();
    motionPreference.addEventListener('change', syncPreference);
    window.addEventListener('portfolio:menu', handleMenu);
    window.addEventListener('portfolio:navigate', handleNavigate);
    document.addEventListener('click', handleClick);
    window.addEventListener('hashchange', restoreRoute);
    window.addEventListener('popstate', restoreRoute);
    // Restore direct links after the loader; normalize older #section links too.
    const initialFrame = requestAnimationFrame(restoreRoute);
    return () => {
      motionPreference.removeEventListener('change', syncPreference);
      window.removeEventListener('portfolio:menu', handleMenu);
      window.removeEventListener('portfolio:navigate', handleNavigate);
      document.removeEventListener('click', handleClick);
      window.removeEventListener('hashchange', restoreRoute);
      window.removeEventListener('popstate', restoreRoute);
      history.scrollRestoration = previousRestoration;
      cancelAnimationFrame(initialFrame);
      lenis?.destroy();
    };
  }, [enabled]);

  return children;
}
