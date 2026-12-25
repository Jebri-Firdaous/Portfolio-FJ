export default function TimelineItem({ experience }) {
  return (
    <article>
      {experience.date && <span className="date">{experience.date}</span>}
      <h3>{experience.position}</h3>
      <div className="co">{experience.company}</div>
      {experience.description && <p>{experience.description}</p>}
      {experience.technologies && experience.technologies.length > 0 && (
        <div className="tags">
          {experience.technologies.map((tech, i) => (
            <span key={i} className="tag">{tech}</span>
          ))}
        </div>
      )}
    </article>
  );
}
