import React from 'react';
import LatentSpace from './LatentSpace';
import { LINKS } from '../../data/content';

const Hero = () => (
  <section className="hero" id="accueil">
    <div className="wrap">
      <div className="hero-grid">
        <div>
          <h1>AHOUSSI<br />Sainth-Nathan</h1>
          <p className="hero-role">Data &amp; AI Developer</p>
          <p className="hero-phrase">
            De la donnée brute aux systèmes intelligents, je transforme la complexité en solutions utiles.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projets">Voir mes projets &gt;</a>
            <a className="btn btn-ghost" href={LINKS.cv} download>Télécharger mon CV &gt;</a>
          </div>
        </div>
        <LatentSpace />
      </div>
      <div className="hero-meta">
        <span>Janv. 2027 · 12/24 mois · Île-de-France</span>
        <span>Scroll ↓</span>
      </div>
    </div>
  </section>
);

export default Hero;
