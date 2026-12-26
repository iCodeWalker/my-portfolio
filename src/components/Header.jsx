import React from 'react';
import { resume } from '../constants/site';

export default function Header() {
  return (
    <header className="site-header">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Vaibhav Kadwey, home">
          VK<span>.</span>
        </a>
        <span className="nav-divider" aria-hidden="true" />
        <a href="#work">Work</a>
        <a href="#about">About me</a>
        <a href="#contact">Contact</a>
        <a className="resume" href={resume} target="_blank" rel="noreferrer">
          Resume <span aria-hidden="true">&#8599;</span>
        </a>
      </nav>
    </header>
  );
}
