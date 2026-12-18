
import './Skills.css';

const skillGroups = [
  {
    number: '01',
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    number: '02',
    title: 'Tools & Workflow',
    description: 'Tools I use to develop, manage and deploy projects.',
    skills: ['Git', 'GitHub', 'VS Code', 'Vite', 'Vercel']
  },
  {
    number: '03',
    title: 'Backend & Data',
    description: 'Expanding my knowledge beyond frontend development.',
    skills: ['Python', 'SQL', 'Node.js', 'Express']
  },
  {
    number: '04',
    title: 'Exploring',
    description: 'Technologies and workflows I am actively exploring.',
    skills: ['AI Integration', 'Automation', 'Machine Learning']
  }
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-heading">
        <span>MY TOOLKIT</span>
        <h2>
          Technologies I <span>work with.</span>
        </h2>
        <p>
          The tools, technologies and concepts I'm learning
          and using to build digital products.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.number}>
            <span className="skill-number">{group.number}</span>

            <h3>{group.title}</h3>

            <p>{group.description}</p>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
