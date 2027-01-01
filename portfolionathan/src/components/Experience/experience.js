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

const SNAKE_PATH =
  'M160 0 V110 C160 175 80 175 80 240 V430 C80 495 160 495 160 560 V750 C160 815 80 815 80 880 V1070 C80 1135 140 1135 140 1200';

const Snake = () => (
  <svg
    className="timeline-snake"
    viewBox="0 0 240 1200"
    preserveAspectRatio="none"
    aria-hidden="true"
    focusable="false"
  >
    {[
      { color: '#3d82f6', dash: '100 200', offset: 0 },
      { color: '#1e40c8', dash: '100 200', offset: -100 },
      { color: '#3d82f6', dash: '100 200', offset: -200 },
    ].map((segment) => (
      <path
        key={segment.offset}
        d={SNAKE_PATH}
        pathLength="300"
        fill="none"
        stroke={segment.color}
        strokeWidth="18"
        strokeLinecap="butt"
        strokeDasharray={segment.dash}
        strokeDashoffset={segment.offset}
        vectorEffect="non-scaling-stroke"
      />
    ))}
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
                <div className="job-missions">
                  {job.points.map((point) => <p key={point}>{point}</p>)}
                </div>
              </div>
              <span className="job-node" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="job-when"><b>{job.period}</b><span>{job.months}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
