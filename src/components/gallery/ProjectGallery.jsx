import React, { useState, useEffect } from 'react';
import { projects } from '../../constants/projects';
import { email, profiles } from '../../constants/site';
import useProjectCarousel from './useProjectCarousel';
import useGallerySound from '../../hooks/useGallerySound';
import ProjectPicker from './ProjectPicker';
import ProjectControls from './ProjectControls';
import ProjectTiles from './ProjectTiles';
import Artwork from './Artwork';

export default function ProjectGallery() {
  const { track, stage, selected, goTo, motion, toggleMotion } = useProjectCarousel();
  const { sound, toggleSound } = useGallerySound(selected);
  const [invert, setInvert] = useState(false);
  const [details, setDetails] = useState(false);
  const last = projects.length - 1;
  const project = projects[selected];
  useEffect(() => setDetails(false), [selected]);
  function navigate(event) {
    if (event.key === 'Escape') setDetails(false);
    const keys = { ArrowDown: selected + 1, ArrowUp: selected - 1, Home: 0, End: last };
    if (!Object.hasOwn(keys, event.key)) return;
    if (keys[event.key] < 0 || keys[event.key] > last) return;
    event.preventDefault();
    goTo(keys[event.key]);
  }

  return (
    <section ref={track} id="work" aria-label="Selected work">
      <div ref={stage} className={'showcase' + (invert ? ' inverted' : '')} onKeyDown={navigate}>
        <aside className="tile-panel">
          <a href="#top">Selected work</a>
          <ProjectTiles selected={selected} goTo={goTo} motion={motion} />
          <div className="gallery-settings">
            <button aria-pressed={invert} onClick={() => setInvert(!invert)}>
              Invert color
            </button>
            <button className="motion-toggle" aria-pressed={motion} onClick={toggleMotion}>
              Motion: {motion ? 'On' : 'Off'}
            </button>
            <button aria-pressed={sound} onClick={toggleSound}>
              Sound: {sound ? 'On' : '—'}
            </button>
          </div>
        </aside>
        <div className="project-panel">
          {projects.map((item) => (
            <div key={item.name} className="project-image">
              <Artwork project={item} />
            </div>
          ))}
          <nav aria-label="Gallery navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href={profiles.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={'mailto:' + email}>{email} ↗</a>
          </nav>
          <ProjectPicker
            selected={selected}
            goTo={goTo}
            details={details}
            setDetails={setDetails}
          />
          <ProjectControls
            last={last}
            selected={selected}
            goTo={goTo}
            details={details}
            setDetails={setDetails}
            project={project}
          />
        </div>
      </div>
    </section>
  );
}
