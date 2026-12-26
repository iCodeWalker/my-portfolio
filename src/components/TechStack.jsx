import React from 'react';
import { techGroups } from '../constants/tech';

export default function TechStack() {
  return (
    <section id="tech-stack" className="tech-stack reveal" aria-labelledby="tech-title">
      <h2 id="tech-title">My tech stack</h2>
      {techGroups.map(([category, tools]) => (
        <div className="tech-group" key={category}>
          <h3>{category}</h3>
          <ul>
            {tools.map(([icon, name]) => (
              <li key={icon} tabIndex={0}>
                <img
                  src={import.meta.env.BASE_URL + 'tech/' + icon + '.svg'}
                  alt=""
                  width="54"
                  height="54"
                  loading="lazy"
                />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
