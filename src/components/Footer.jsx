import React from 'react';
import { email, profiles } from '../constants/site';

export default function Footer() {
  return (
    <footer className="footer-strip">
      <nav aria-label="Contact and profile links">
        <a
          href={profiles.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <img src={import.meta.env.BASE_URL + 'tech/github-icon.svg'} alt="" />
        </a>
        <a
          href={profiles.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          title="Instagram"
        >
          <img src={import.meta.env.BASE_URL + 'instagram.svg'} alt="" />
        </a>
        <a className="footer-email" href={'mailto:' + email}>
          <span>Email me</span>
        </a>
        <a
          href={profiles.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <img src={import.meta.env.BASE_URL + 'linkedin.svg'} alt="" />
        </a>
        <a href="#top" aria-label="Back to top" title="Back to top">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 21V4M4 12l8-8 8 8" />
          </svg>
        </a>
      </nav>
      <p className="footer-address">{email}</p>
      <small>&copy; {new Date().getFullYear()} Vaibhav Kadwey</small>
    </footer>
  );
}
