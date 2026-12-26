import React, { useState } from 'react';
import PixelPortrait from './PixelPortrait';
import { experience, featuredTools } from '../constants/experience';
import { resume } from '../constants/site';

export default function About() {
  const [activeCompany, setActiveCompany] = useState(null);
  return (
    <section id="about" className="about reveal" aria-labelledby="about-title">
      <h2 id="about-title">A bit about me</h2>
      <div className="about-row bio">
        <article>
          <h3>Some context</h3>
          <p>
            I?m Vaibhav Kadwey, a software developer with over six years of experience building web
            and mobile apps. I work with React, React Native and Flutter.
          </p>
          <p>
            At Cibirix, I build tools that let people configure carports and sheds in 3D. I?ve also
            worked on virtual eyewear try-ons, device dashboards and payment flows.
          </p>
        </article>
        <div className="portrait" aria-hidden="true">
          <PixelPortrait />
        </div>
      </div>
      <div className="about-row career">
        <article>
          <h3>Education</h3>
          <div className="milestone">
            <small>2020</small>
            <strong>B.E. in Electrical and Electronics Engineering</strong>
            <small>Birla Institute of Technology, Mesra</small>
          </div>
        </article>
        <article>
          <div className="career-title">
            <h3>Work experience</h3>
            <a href={resume} target="_blank" rel="noreferrer">
              Resume &#8599;
            </a>
          </div>
          <div className="roles">
            {experience.map(([date, title, company, projects]) => {
              const expanded = activeCompany === company;
              return (
                <React.Fragment key={company}>
                  <button
                    className="milestone"
                    aria-expanded={expanded}
                    onClick={() => setActiveCompany(expanded ? null : company)}
                  >
                    <small>{date}</small>
                    <strong>{title}</strong>
                    <small>
                      {company} <span aria-hidden="true">{expanded ? '\u2212' : '+'}</span>
                    </small>
                  </button>
                  {expanded && (
                    <div className="role-detail">
                      {projects.map(({ name, summary }) => (
                        <div key={name}>
                          <h4>{name}</h4>
                          <p>{summary}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </article>
      </div>
      <div className="about-row craft">
        <article>
          <h3>Building in 3D</h3>
          <p>
            I use React Three Fiber to turn dimensions and design choices into interactive models.
          </p>
          <svg
            className="blueprint"
            viewBox="0 0 400 210"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <path
                key={i}
                transform={'translate(' + i * 19 + ' ' + -i * 6 + ')'}
                d="M40 194V110L125 56L210 110V194L125 207Z M40 110L210 110 M125 56V207"
              />
            ))}
            <path d="M40 194l152-48M40 110l152-48M125 56L277 8M210 110l152-48M210 194l152-48" />
          </svg>
        </article>
        <article>
          <h3>Web &amp; mobile</h3>
          <p>I build reusable interfaces and ship apps for browsers, iOS and Android.</p>
          <ul className="tool-deck">
            {featuredTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
