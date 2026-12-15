import { useEffect, useState } from 'react';
import './Loader.css';
import { HoneycombLoader } from './ui/honeycomb-loader';

export default function Loader({ onComplete }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let completionTimeout;
    const exitTimeout = window.setTimeout(() => {
      setLeaving(true);
      completionTimeout = window.setTimeout(onComplete, reducedMotion.matches ? 120 : 1000);
    }, reducedMotion.matches ? 150 : 1500);
    const skip = event => { if (event.key === 'Escape') onComplete(); };
    window.addEventListener('keydown', skip);
    return () => {
      window.clearTimeout(exitTimeout);
      window.clearTimeout(completionTimeout);
      window.removeEventListener('keydown', skip);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);
  return <div className={`cinema-loader${leaving ? ' cinema-loader--leaving' : ''}`}>
    <div className="cinema-loader__curtain cinema-loader__curtain--top" aria-hidden="true" />
    <div className="cinema-loader__curtain cinema-loader__curtain--bottom" aria-hidden="true" />
    <div className="cinema-loader__identity" role="status" aria-label="Opening Nicos Avergonzado’s portfolio">
      <HoneycombLoader role="presentation" aria-label={undefined} aria-hidden="true" />
    </div>
  </div>;
}
