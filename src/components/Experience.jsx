const experiences = [
  {
    role: 'Junior Frontend Developer',
    company: 'TechCorp Inc.',
    period: '2024 — Present',
    tools: ['React', 'TypeScript', 'AWS'],
  },
  {
    role: 'Full-Stack Developer',
    company: 'StartupXYZ',
    period: '2023 — 2026',
    tools: ['Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    role: 'Frontend Developer',
    company: 'Digital Agency',
    period: '2023 — 2026',
    tools: ['React', 'Tailwind', 'Figma'],
  },
  {
    role: 'App Developer',
    company: 'Independent',
    period: '2024 — Present',
    tools: ['React Native', 'Expo', 'Firebase'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="ed-band" aria-labelledby="experience-title">
      <div className="ed-label" data-rev>
        <span>05 / EXPERIENCE</span>
        <span aria-hidden="true">＋</span>
      </div>

      <div className="ed-heading">
        <h2 id="experience-title">
          {['WORK', 'IN', 'PROGRESS.'].map((word, index) => (
            <span className="ed-word" data-rev style={{ '--d': `${index * 38}ms` }} key={word}>
              {word}{' '}
            </span>
          ))}
        </h2>
        <p>A few roles and environments<br />that have shaped my work.</p>
      </div>

      <div className="ed-experience">
        {experiences.map(({ role, company, period, tools }, index) => (
          <article data-rev style={{ '--d': `${index * 70}ms` }} key={`${company}-${role}`}>
            <span className="ed-mono" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <h3>{role}<small>{company}</small></h3>
            <p className="ed-experience__tools">{tools.join(' · ')}</p>
            <span className="ed-mono ed-experience__period">{period}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
