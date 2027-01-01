import React from 'react';
import portrait from '../../Images/moi.jpg';

const Presentation = () => (
  <section className="section" id="a-propos">
    <div className="wrap about-grid">
      <div className="portrait">
        <img src={portrait} alt="Portrait de Sainth-Nathan Ahoussi" loading="lazy" />
      </div>
      <div className="about-text">
        <p className="eyebrow">À propos</p>
        <h2 className="section-title">Derrière les données, il y a toujours une idée.</h2>
        <p>
          En <strong>M1 IA et Big Data à l'ETNA</strong>, après un BUT Informatique à Paris-Saclay,
          je relie développement, donnée et intelligence artificielle. Mon fil conducteur :
          comprendre, expérimenter et construire des outils qui servent vraiment.
        </p>
        <p>
          Disponible dès <strong>janvier 2027</strong> pour <strong>12 ou 24 mois</strong> en
          Île-de-France. Le cinéma, le jeu vidéo et la guitare nourrissent aussi ma façon de créer.
        </p>
        <div className="facts">
          <div className="fact"><b>Janv. 2027</b><span>Début d'alternance, 12 ou 24 mois</span></div>
          <div className="fact"><b>1 vendredi / 3</b><span>À l'école, + 33 h d'e-learning</span></div>
          <div className="fact"><b>B2 · C1 oral</b><span>Anglais, TOEIC valable jusqu'en 2027</span></div>
        </div>
      </div>
    </div>
  </section>
);

export default Presentation;
