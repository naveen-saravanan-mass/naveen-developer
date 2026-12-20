import { skillCategories } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <h2 className="section__title reveal">Skills</h2>
      <div className="skills">
        {skillCategories.map((cat) => (
          <article key={cat.id} className="skill-card reveal">
            <h3>{cat.title}</h3>
            <ul>
              {cat.items.map((s) => (
                <li key={s.name}><span className="skill-card__icon" aria-hidden="true">{s.glyph}</span>{s.name}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
