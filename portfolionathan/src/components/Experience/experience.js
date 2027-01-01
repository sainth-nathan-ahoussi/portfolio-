import React, { useEffect, useRef } from 'react';
import { EXPERIENCE } from '../../data/content';

const NOTES = ['♪', '♫', '♩', '♬', '♩', '♪', '♫', '♩'];

const MusicStrip = () => (
  <div className="music-strip" aria-hidden="true">
    <div className="music-track">
      {[0, 1].map((copy) => (
        <span className="music-phrase" key={copy}>
          {NOTES.concat(NOTES).map((note, i) => (
            <span className={'music-note n' + (i % 4)} key={i}>{note}</span>
          ))}
        </span>
      ))}
    </div>
  </div>
);

const Snake = () => (
  <svg
    className="timeline-snake"
    viewBox="0 0 220 1200"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="snake-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3d82f6" />
        <stop offset="55%" stopColor="#2456e6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    <path
      d="M140 0 V120 Q140 190 70 190 Q0 190 0 260 V470 Q0 540 70 540 H150 Q220 540 220 610 V820 Q220 890 150 890 H70 Q0 890 0 960 V1120 Q0 1170 60 1170 H120"
      fill="none"
      stroke="url(#snake-grad)"
      strokeWidth="20"
      strokeLinecap="round"
    />
  </svg>
);

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return undefined;
    const items = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('in-view'));
      return undefined;
    }
    root.classList.add('reveal-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section experience-section" id="parcours" ref={sectionRef}>
      <MusicStrip />
      <div className="wrap">
        <h2 className="section-title experience-title two-lines">
          <span>Apprendre. Construire.</span>
          <span>Recommencer.</span>
        </h2>
        <div className="timeline">
          <Snake />
          {EXPERIENCE.map((job, index) => (
            <article
              className={'job reveal ' + (index % 2 === 0 ? 'job-left' : 'job-right')}
              key={job.company}
            >
              <div className="job-card">
                <h3>{job.company}</h3>
                <p className="job-role">{job.role}</p>
                <p className="job-place">{job.place}</p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
              <span className="job-node" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="job-when"><b>{job.period}</b>{job.months}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
