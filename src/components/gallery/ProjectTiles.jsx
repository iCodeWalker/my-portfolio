import useTileAutoplay from './useTileAutoplay';
import React from 'react';
import { projects } from '../../constants/projects';

const columns = [0, 1].map((column) =>
  projects
    .map((project, index) => ({ project, index }))
    .filter(({ index }) => index % 2 === column),
);

export default function ProjectTiles({ selected, goTo, motion }) {
  const strip = useTileAutoplay(motion);
  return (
    <div
      ref={strip}
      className="project-tiles"
      data-motion={motion}
      role="group"
      aria-label="Choose a project"
    >
      {columns.map((items, column) => (
        <div className="tile-column" key={column}>
          <div className="tile-track">
            {[false, true].map((copy) => (
              <div className="tile-set" key={String(copy)} aria-hidden={copy || undefined}>
                {items.map(({ project, index }) => (
                  <button
                    key={project.name}
                    style={{ '--tile-order': index + (copy ? projects.length : 0) }}
                    className={'project-tile tile-' + project.art}
                    aria-label={project.name}
                    aria-current={selected === index ? 'true' : undefined}
                    tabIndex={copy ? -1 : 0}
                    onClick={() => goTo(index)}
                  >
                    <span>{project.name}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
