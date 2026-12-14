const FOCUS_AREAS = [
  {
    icon: 'SEC',
    title: 'Cybersecurity',
    description: 'Understanding how systems work, identifying security threats, and strengthening digital security.',
  },
  {
    icon: 'AI',
    title: 'Artificial Intelligence',
    description: 'Exploring how AI can contribute to threat analysis and intelligent security solutions.',
  },
  {
    icon: 'NET',
    title: 'Security & Threat Analysis',
    description: 'Analysing suspicious activities and patterns using AI-assisted investigation approaches.',
  },
  {
    icon: 'PY',
    title: 'Python Programming',
    description: 'Developing practical solutions through hands-on learning and structured problem solving.',
  },
];

export default function About() {
  return (
    <article className="content-panel">
      <header className="panel-header">
        <h2 className="panel-title">Building at the intersection of Cybersecurity and AI.</h2>
        <div className="title-underline" />
      </header>

      <section className="about-intro">
        <p>
          I&apos;m a Computer Science Engineering fresher with a growing interest in Cybersecurity
          and Artificial Intelligence. I&apos;m particularly interested in how AI can contribute to
          identifying security threats, analysing suspicious activities, and strengthening digital
          security. I enjoy exploring technology, understanding how systems work, and developing
          practical solutions through hands-on learning.
        </p>
      </section>

      <section className="subsection">
        <h3 className="subsection-title">Education</h3>
        <ol className="timeline-list">
          <li className="timeline-item">
            <h4 className="timeline-title">B.Tech / Computer Science and Engineering</h4>
            <span className="timeline-meta mono">
              Amal Jyothi College of Engineering, Kanjirapally • Sem 1
            </span>
            <p className="timeline-desc">Status: Engineering Student</p>
          </li>
        </ol>
      </section>

      <section className="subsection">
        <h3 className="subsection-title">Areas of Interest</h3>
        <div className="focus-grid">
          {FOCUS_AREAS.map((item) => (
            <div className="focus-card" key={item.title}>
              <div className="focus-icon mono">{item.icon}</div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
