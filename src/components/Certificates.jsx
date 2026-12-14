const CERTIFICATES = [
  {
    id: 'cert-01',
    name: 'Python Programming',
    institution: 'Csoft',
    year: '2026',
    description:
      'The 3-month (~100 to 120 hours) Python Professional Course at CSoft IT Solutions (CSOFT Technology), Pala, Kottayam, covers a comprehensive curriculum starting with core Python fundamentals, control structures, and data structures. The program extends into advanced data analysis and visualization tools, including numerical computing with NumPy, data manipulation using Pandas, and graphical plotting with Matplotlib.',
  },
];

export default function Certificates() {
  return (
    <article className="content-panel">
      <header className="panel-header">
        <h2 className="panel-title">Certificates</h2>
        <div className="title-underline" />
      </header>

      <div className="certificates-grid">
        {CERTIFICATES.map((cert) => (
          <article className="certificate-card" key={cert.id}>
            <div className="certificate-body">
              <div className="certificate-meta mono">
                <span>{cert.institution}</span>
                <span>{cert.year}</span>
              </div>
              <h3 className="certificate-title">{cert.name}</h3>
              <p className="certificate-desc">{cert.description}</p>
            </div>
          </article>
        ))}
      </div>
    </article>
  );
}
