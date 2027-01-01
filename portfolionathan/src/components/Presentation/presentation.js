import React from 'react';
import portrait from '../../Images/moi.jpg';

const Presentation = () => (
  <section className="section" id="a-propos">
    <div className="wrap about-grid">
      <div className="portrait">
        <img src={portrait} alt="Portrait de Sainth-Nathan Ahoussi" loading="lazy" />
      </div>
      <div className="about-text">
        <h2 className="section-title two-lines"><span>Derrière les données,</span><span>il y a toujours une idée.</span></h2>
        <p>
          En <strong>M1 IA et Big Data à l'ETNA</strong>, après un BUT Informatique à Paris-Saclay,
          je relie développement, donnée et intelligence artificielle. Mon fil conducteur :
          comprendre, expérimenter et construire des outils qui servent vraiment.
        </p>
        <p>
          Disponible dès <strong>janvier 2027</strong> pour <strong>12 ou 24 mois</strong> en
          Île-de-France. Le cinéma, le jeu vidéo et la guitare nourrissent aussi ma façon de créer.
        </p>
        <a className="about-link" href="#passions">L'autre côté de l'écran &gt;</a>
      </div>
    </div>
  </section>
);

export default Presentation;
