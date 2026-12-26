import React from 'react';

export default function ProjectControls({ last, selected, goTo, details, setDetails, project }) {
  return details ? (
    <div className="project-details">
      <p>{project.description}</p>
      <ul className="tags">
        {project.stack.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      <a href={project.url} target="_blank" rel="noreferrer">
        {project.action} ↗
      </a>
      {project.source && (
        <a href={project.source} target="_blank" rel="noreferrer">
          GitHub &#8599;
        </a>
      )}
      <button onClick={() => setDetails(false)}>Close ×</button>
    </div>
  ) : (
    <div className="project-tools">
      <button onClick={() => setDetails(true)}>Project info +</button>
      <div className="project-arrows">
        <button
          disabled={selected === 0}
          aria-label="Previous project"
          onClick={() => goTo(selected - 1)}
        >
          ↑
        </button>
        <button
          disabled={selected === last}
          aria-label="Next project"
          onClick={() => goTo(selected + 1)}
        >
          ↓
        </button>
      </div>
      <a href={project.url} target="_blank" rel="noreferrer">
        {project.action} ↗
      </a>
    </div>
  );
}
