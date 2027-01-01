import React from 'react';

const TEXT = 'Disponible dès janvier 2027 · Alternance Data & IA · 12 ou 24 mois · Île-de-France · ';

const Marquee = () => (
  <div className="marquee" aria-label="Disponible dès janvier 2027, alternance Data et IA, 12 ou 24 mois, Île-de-France">
    <div className="marquee-track" aria-hidden="true">
      {Array.from({ length: 8 }).map((_, i) => <span key={i}>{TEXT}</span>)}
    </div>
  </div>
);

export default Marquee;
