
import './Projects.css';

const projects = [
  {
    number: '01',
    category: 'WEB DEVELOPMENT',
    name: 'Clinic Website',
    description:
      'A modern clinic website designed to present services, build trust and make it easier for visitors to enquire about appointments.',
    tech: ['React', 'CSS', 'JavaScript'],
    liveLink: 'https://clinic-book-six.vercel.app/',
    githubLink: 'https://github.com/29pavan06kumar/ClinicBook'
  },
  {
    number: '02',
    category: 'BUSINESS WEBSITE',
    name: 'Apex Academy',
    description:
      'A responsive coaching institute website featuring course information, faculty profiles, student testimonials and WhatsApp enquiries.',
    tech: ['React', 'CSS', 'JavaScript'],
    liveLink: 'https://apex-academy-mu.vercel.app/',
    githubLink: 'https://github.com/29pavan06kumar/Apex-Academy'
  },
  {
    number: '03',
    category: 'JAVASCRIPT PROJECT',
    name: 'MOODY',
    description:
      'A mood-based music discovery application that helps users explore songs based on how they feel.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveLink: 'https://moody-flame.vercel.app/',
    githubLink: 'https://github.com/29pavan06kumar/MOODY'
  }
];

function Projects() {
  return (
    <section className="projects" id="work">
      <div className="projects-heading">
        <span>SELECTED WORK</span>
        <h2>
          Things I've <span>built.</span>
        </h2>
        <p>
          A collection of projects where I've explored ideas,
          learned new technologies and turned concepts into
          working digital experiences.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-preview">
              <span>{project.number}</span>
              <h3>{project.name}</h3>
              <div className="preview-decoration"></div>
            </div>

            <div className="project-info">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Website ↗
                </a>

                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
