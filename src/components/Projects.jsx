const projects = [
  {
    id: 'scamps',
    title: 'SCAMPS',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    description: 'A web application for managing student academic performance.',
  },
  {
    id: 'srms',
    title: 'SRMS',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    description: 'A web application for managing student results.',
  },
  {
    id: 'java-mastery',
    title: 'JavaMastery',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
    description: 'A web application for learning Java programming.',
  },
];

export const Projects = () => {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title" id="projects-title">Projects</h2>
          <p className="section-subtitle">
            A selection of applications I&apos;ve explored and built while developing my skills.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-visual" aria-hidden="true">
                <span className="project-mark">{project.title}</span>
                <span className="project-grid-mark" />
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="project-technologies" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => (
                    <li className="technology-badge" key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};