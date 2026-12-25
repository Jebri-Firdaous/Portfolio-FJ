export default function SkillGroup({ category }) {
  return (
    <div className="sk">
      <h3>{category.name}</h3>
      <div className="tags">
        {category.skills.map((skill, i) => (
          <span key={i} className="tag">{skill}</span>
        ))}
      </div>
    </div>
  );
}
