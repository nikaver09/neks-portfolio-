import { useEffect, useState } from 'react';
import ContributionSkyline, { type ContributionDay } from './ui/contribution-skyline';
import './GithubSkyline.css';

const FEED = 'https://github-contributions-api.jogruber.de/v4/nikaver09?y=last';

export default function GithubSkyline() {
  const [days, setDays] = useState<ContributionDay[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [checked, setChecked] = useState<Date | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    let disposed = false;
    let fetching = false;
    let controller: AbortController | null = null;
    let timeout: ReturnType<typeof setTimeout>;
    let lastAttempt = 0;
    const load = async () => {
      if (fetching) return;
      fetching = true;
      lastAttempt = Date.now();
      controller = new AbortController();
      timeout = setTimeout(() => controller?.abort(), 12000);
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(FEED, { signal: controller.signal, cache: 'no-store' });
        if (!response.ok) throw new Error('Contribution feed unavailable');
        const payload = await response.json();
        if (!Array.isArray(payload.contributions) || !payload.contributions.length) throw new Error('Invalid feed');
        const dates = new Set<string>();
        const next: ContributionDay[] = payload.contributions.map((day: ContributionDay) => {
          if (typeof day.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day.date) || !Number.isFinite(Date.parse(day.date)) || !Number.isInteger(day.count) || day.count < 0 || dates.has(day.date)) throw new Error('Invalid contribution day');
          dates.add(day.date);
          return { date: day.date, count: day.count };
        });
        next.sort((a, b) => a.date.localeCompare(b.date));
        if (!disposed) { setDays(next); setChecked(new Date()); }
      } catch {
        if (!disposed) setError(true);
      } finally {
        clearTimeout(timeout);
        fetching = false;
        if (!disposed) setLoading(false);
      }
    };
    const refreshVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastAttempt >= 300000) void load();
    };
    void load();
    const interval = setInterval(refreshVisible, 300000);
    document.addEventListener('visibilitychange', refreshVisible);
    return () => {
      disposed = true;
      controller?.abort();
      clearTimeout(timeout);
      clearInterval(interval);
      document.removeEventListener('visibilitychange', refreshVisible);
    };
  }, [revision]);

  return <div className="github-skyline ed-dark" aria-labelledby="github-skyline-title">
    <div className="github-skyline__heading">
      <div><p className="ed-mono">GITHUB CONTRIBUTIONS</p><h3 id="github-skyline-title">THE WORK, DAY BY DAY.</h3><p>A year of GitHub activity, from a flat heat map to a living skyline.</p></div>
      <a href="https://github.com/nikaver09" target="_blank" rel="noreferrer" className="ed-text-link">@NIKAVER09 ↗</a>
    </div>
    <div className="github-skyline__status"><p role="status">{loading ? 'Fetching GitHub activity…' : error ? (days ? 'Refresh unavailable — showing the last successfully loaded data.' : 'GitHub activity is unavailable. Please retry or view the profile.') : `Public contribution feed · Checked ${checked?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}</p><button type="button" disabled={loading} onClick={() => setRevision(value => value + 1)}>{loading ? 'UPDATING…' : error ? 'RETRY ↻' : 'REFRESH ↻'}</button></div>
    {days ? <ContributionSkyline data={days} palette="mono" defaultView="3d" className="github-skyline__chart" /> : <div className="github-skyline__placeholder" aria-busy={loading}>{loading ? 'Loading contribution skyline…' : 'No contribution data loaded.'}</div>}
    <p className="github-skyline__note">Updates every five minutes while this page is visible. The public feed may lag behind GitHub. <a href="https://github.com/grubersjoe/github-contributions-api" target="_blank" rel="noreferrer">Data source ↗</a></p>
  </div>;
}
