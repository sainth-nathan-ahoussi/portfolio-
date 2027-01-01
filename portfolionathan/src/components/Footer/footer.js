import React from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../../data/content';

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <p className="footer-signature">Data. Intelligence. Intention.</p>
          <h2>Restons en contact.</h2>
          <p>
            Alternance Data ou IA dès janvier 2027, 12 ou 24 mois en Île-de-France.
            Le plus simple : un e-mail, un message LinkedIn, ou mon CV en un clic.
          </p>
          <div className="footer-links">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={'mailto:' + LINKS.email}>Email</a>
            <a href={LINKS.cv} download>CV PDF</a>
          </div>
        </div>
        <div className="cv-box">
          <h3>Mon CV, en un clic</h3>
          <p>Le PDF à jour, avec disponibilité, rythme d'alternance et compétences prouvées.</p>
          <a className="btn btn-primary" href={LINKS.cv} download>Télécharger mon CV</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2027 AHOUSSI Sainth-Nathan · Tous droits réservés.</span>
        <span>
          <Link to="/mentions-legales">Mentions légales</Link>
          {' · '}
          <a href="#accueil">Retour en haut ↑</a>
        </span>
      </div>
    </div>
  </footer>
);

export default Footer;
