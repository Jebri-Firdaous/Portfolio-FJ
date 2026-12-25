import { Link } from 'react-router-dom';

export default function ProjectCard({ project, index }) {
  const gradientIndex = index % 4;
  const gradients = [
    'linear-gradient(135deg,var(--brand),var(--deep))',
    'linear-gradient(135deg,var(--brand-2),var(--deep))',
    'linear-gradient(200deg,var(--brand),#2a0409)',
    'linear-gradient(160deg,var(--deep),var(--brand-2))'
  ];

  return (
    <Link to="/projets" className="pc" data-cat={project.categories.join(' ')}>
      <div className="ph" style={{ background: gradients[gradientIndex] }}>
        <span>{project.subtitle}</span>
      </div>
      <div className="bd">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.technologies.map((tech, i) => (
            <span key={i} className="tag">{tech}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
