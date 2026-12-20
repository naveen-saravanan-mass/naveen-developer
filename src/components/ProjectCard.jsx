export default function ProjectCard({ project }) {
  const { title, description, technologies, image, liveDemo, github, featured } = project;
  return (
    <article className="card reveal">
      <div className="card__media">
        {image ? (
          <img src={image} alt={`${title} preview`} loading="lazy" width="640" height="360" />
        ) : (
          <div className="card__placeholder" role="img" aria-label={`${title} preview`}>{title.charAt(0)}</div>
        )}
        {featured && <span className="card__badge">Featured</span>}
      </div>
      <div className="card__body">
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags" aria-label="Technologies">
          {technologies.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="card__links">
          <a className="btn btn--sm" href={liveDemo} target="_blank" rel="noopener noreferrer">Live Demo</a>
          <a className="btn btn--sm btn--ghost" href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </div>
    </article>
  );
}
