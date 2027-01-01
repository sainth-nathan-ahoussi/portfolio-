import React from 'react';
import { SKILLS } from '../../data/content';

const Row = ({ items, offset, reverse }) => (
  <div className={reverse ? 'skill-row reverse' : 'skill-row'}>
    <div className="skill-track">
      {[0, 1].map((copy) => (
        <React.Fragment key={copy}>
          {items.map((skill, i) => (
            <span className="chip" key={skill} aria-hidden={copy === 1}>
              <i>{String(offset + i + 1).padStart(2, '0')}</i>{skill}
            </span>
          ))}
        </React.Fragment>
      ))}
    </div>
  </div>
);

const Skillset = () => (
  <section className="section skills" id="stack">
    <div className="wrap">
      <p className="eyebrow">Stack technique</p>
      <h2 className="section-title">Skills</h2>
      <p className="section-intro">Les outils que j'utilise vraiment, prouvés par mes stages et mes projets.</p>
    </div>
    <div className="skill-rows">
      <Row items={SKILLS.slice(0, 6)} offset={0} />
      <Row items={SKILLS.slice(6)} offset={6} reverse />
    </div>
  </section>
);

export default Skillset;
