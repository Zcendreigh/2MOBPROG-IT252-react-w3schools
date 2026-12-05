import withLogger from '../hoc/withLogger.jsx';

function ProjectCard({ project, onOpen }) {
  const { title, description, tags } = project;

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="card__tags">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <button type="button" className="btn btn--ghost" onClick={() => onOpen(project)}>
        View details
      </button>
    </article>
  );
}

// Wrapped with the HOC — open the browser console to see the logs.
export default withLogger(ProjectCard);

