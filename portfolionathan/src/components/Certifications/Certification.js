import React, { useState } from 'react';
import { CERTIFICATES } from '../../data/content';

const FILTERS = ['Tous', 'IA', 'MCP', 'Anglais'];

const Certifications = () => {
  const [filter, setFilter] = useState('Tous');
  const visible = CERTIFICATES.filter(
    (cert) => filter === 'Tous' || cert.categories.includes(filter)
  );
  return (
    <section className="section" id="certificats" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <p className="eyebrow">Certifications</p>
        <h2 className="section-title">Certificats</h2>
        <p className="section-intro">
          Mes certifications Anthropic et mon TOEIC, vérifiables en ligne.
        </p>
        <div className="filters" role="group" aria-label="Filtrer les certificats par domaine">
          <span>Filtrer par domaine</span>
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              className="filter-btn"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="cards">
          {visible.map((cert, index) => (
            <article className="card" key={cert.id}>
              <div className={'cert-cover ' + cert.variant} aria-hidden="true">
                <div className="cover-top">
                  <span>Aperçu / {String(index + 1).padStart(2, '0')}</span>
                  <span>{cert.date.split(',')[0]}</span>
                </div>
                <div>
                  <div className="cert-initials">{cert.initials}</div>
                  <div className="cert-issuer">{cert.issuer}</div>
                </div>
              </div>
              <div className="card-body">
                <span className="card-tag">{cert.tag}</span>
                <h3>{cert.title}</h3>
                <p>Certificat {cert.issuer} obtenu en {cert.date.toLowerCase()}.</p>
                {cert.reference && <span className="cert-ref">Référence {cert.reference}</span>}
                <div className="card-metric" />
                <a className="card-link" href={cert.url} target="_blank" rel="noreferrer">
                  Voir le certificat &gt;
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
