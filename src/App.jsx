import { useCallback, useState } from 'react';
import Loader from './components/Loader';
import SmoothScroll from './components/SmoothScroll';
import EditorialPortfolio from './components/EditorialPortfolio';
import CertificatesPage from './components/CertificatesPage';
import './App.css';
import './editorial.css';

export default function App() {
  const [certificates, setCertificates] = useState(false);
  const [opening, setOpening] = useState(true);
  const finishOpening = useCallback(() => setOpening(false), []);
  const navigate = value => { setCertificates(value); window.scrollTo({ top: 0, behavior: 'instant' }); };
  return <SmoothScroll enabled={!opening && !certificates}>
    {opening && <Loader onComplete={finishOpening} />}
    <div inert={opening} aria-hidden={opening || undefined}>
      {certificates ? <CertificatesPage onBack={() => navigate(false)} /> : <EditorialPortfolio onCertificates={() => navigate(true)} />}
    </div>
  </SmoothScroll>;
}
