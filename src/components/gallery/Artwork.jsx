import React from 'react';

export default function Artwork({ project }) {
  if (project.screenshot) {
    return (
      <div className={'art ' + project.tone}>
        <img
          className="project-screenshot"
          alt={project.name + ' website preview'}
          src={import.meta.env.BASE_URL + 'projects/' + project.screenshot}
          decoding="async"
          loading="lazy"
        />
      </div>
    );
  }
  const counts = {
    list: 3,
    flow: 3,
    calendar: 20,
    route: 3,
    bars: 7,
    player: 4,
    editor: 5,
    components: 4,
  };
  return (
    <div className={'art ' + project.tone} aria-hidden="true">
      <div className="art-grid" />
      <div className={'mock ' + project.art}>
        <div className="mock-top">
          <i />
          <i />
          <i />
          <span>{project.name}</span>
        </div>
        <div className="mock-body">
          {Array.from({ length: counts[project.art] }, (_, index) => (
            <i key={index} style={{ '--i': index }} />
          ))}
        </div>
      </div>
    </div>
  );
}
