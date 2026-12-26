import React from 'react';
import { projects } from '../../constants/projects';
import { pad } from './format';

export default function ProjectPicker({ selected, goTo, details, setDetails }) {
  return (
    <div className="picker">
      <span>{pad(selected + 1)}</span>
      <div className="project-rows" aria-live="polite">
        {projects.map((item, index) => {
          const offset = index - selected;
          const type = item.category
            .split(' · ')[1]
            .replace('Web app', 'Web Application')
            .replace('Mobile app', 'Mobile Application');
          return (
            <button
              key={item.name}
              aria-current={!offset ? 'true' : undefined}
              aria-hidden={Math.abs(offset) > 1}
              tabIndex={Math.abs(offset) > 1 ? -1 : 0}
              onClick={() => (offset ? goTo(index) : setDetails(!details))}
            >
              <span>{type}</span>
              <i />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>
      <span>{pad(projects.length)}</span>
    </div>
  );
}
