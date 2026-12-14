import { ArrowUpRight } from 'lucide-react';

const PROJECTS = [
  {
    tag: 'Smart Indian Hackathon Project',
    title: 'AI Based Criminal Network Analysis System',
    description:
      'An AI-powered investigation support system that transforms fragmented structured and unstructured crime-related data into an interactive network to uncover connections, analyze key entities, and generate investigation insights.',
    tech: ['Python', 'spaCy', 'NetworkX', 'pyVis', 'Streamlit'],
    url: 'https://github.com/SivaCodez',
    featured: true,
  },
];

export default function Projects() {
  return (
    <article className="content-panel">
      <header className="panel-header">
        <h2 className="panel-title">Projects</h2>
        <div className="title-underline" />
      </header>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className={`project-card ${project.featured ? 'featured' : ''}`}
          >
            <div className="project-top">
              <span className="project-tag mono">{project.tag}</span>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                aria-label={`View ${project.title} on GitHub`}
              >
                <ArrowUpRight size={16} />
              </a>
            </div>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            <div className="project-tech mono">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </article>
  );
}
