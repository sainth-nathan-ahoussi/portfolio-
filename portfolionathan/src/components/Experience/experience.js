import React from 'react';
import { EXPERIENCE } from '../../data/content';

const Experience = () => (
  <section className="section" id="parcours" style={{ paddingTop: 0 }}>
    <div className="wrap">
      <p className="eyebrow">Parcours</p>
      <h2 className="section-title">Apprendre. Construire. Recommencer.</h2>
      <div className="timeline">
        {EXPERIENCE.map((job) => (
          <article className="job" key={job.company}>
            <div className="job-when"><b>{job.period}</b>{job.months}</div>
            <div>
              <h3>{job.company}</h3>
              <p className="job-role">{job.role}</p>
              <p className="job-place">{job.place}</p>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
