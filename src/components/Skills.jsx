const SKILLS = [
  { name: 'HTML / CSS', level: 75 },
  { name: 'Python', level: 60 },
  { name: 'C++', level: 50 },
  { name: 'Git / GitHub', level: 20 },
];

export default function Skills() {
  return (
    <article className="content-panel">
      <header className="panel-header">
        <h2 className="panel-title">Skills</h2>
        <div className="title-underline" />
      </header>

      <section className="subsection">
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
