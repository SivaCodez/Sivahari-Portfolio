const SKILLS = [
  { name: 'Python', level: 85 },
  { name: 'C Programming', level: 80 },
  { name: 'HTML & CSS', level: 88 },
  { name: 'JavaScript', level: 75 },
  { name: 'Algorithms & Data Structures', level: 78 },
  { name: 'Git, GitHub & VS Code', level: 82 },
];

export default function Resume() {
  return (
    <article className="content-panel">
      <header className="panel-header">
        <h2 className="panel-title">Resume</h2>
        <div className="title-underline" />
      </header>

      <section className="subsection">
        <h3 className="subsection-title">Education</h3>
        <ol className="timeline-list">
          <li className="timeline-item">
            <h4 className="timeline-title">B.Tech – Computer Science and Engineering</h4>
            <span className="timeline-meta mono">
              Amal Jyothi College of Engineering, Kanjirapally • Sem 1
            </span>
            <p className="timeline-desc">
              Engineering Student focusing on core computer science, programming logic, and software
              engineering fundamentals.
            </p>
          </li>
        </ol>
      </section>

      <section className="subsection">
        <h3 className="subsection-title">Technical Skills</h3>
        <div className="skills-card">
          {SKILLS.map((skill) => (
            <div className="skill-bar-item" key={skill.name}>
              <div className="skill-bar-info">
                <span>{skill.name}</span>
                <span className="mono">{skill.level}%</span>
              </div>
              <div className="skill-progress-bg">
                <div className="skill-progress-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
