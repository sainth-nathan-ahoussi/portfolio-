import React from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../../data/content';

const SOCIALS = [
  { label: 'LinkedIn', mark: 'in', href: LINKS.linkedin },
  { label: 'GitHub', mark: 'GH', href: LINKS.github },
  { label: 'E-mail', mark: '✉', href: 'mailto:' + LINKS.email },
  { label: 'Kaggle', mark: 'k', href: 'https://www.kaggle.com/sainthnathanahoussi' },
];

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <p className="footer-signature">Data. Intelligence. Intention.</p>
          <h2>Restons en contact.</h2>
          <div className="footer-socials">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                aria-label={social.label}
                title={social.label}
              >
                {social.mark}
              </a>
            ))}
          </div>
          <p className="footer-availability">
            Alternance Data ou IA dès janvier 2027,<br />
            12 ou 24 mois en Île-de-France.
          </p>
        </div>
        <div className="cv-box">
          <h3>Mon CV, en un clic</h3>
          <p>Le PDF à jour : disponibilité, rythme d'alternance et compétences prouvées.</p>
          <div className="cv-row">
            <span className="cv-file">CurriculumVitae_Alternance_AHOUSSI.pdf</span>
            <a className="cv-download" href={LINKS.cv} download>Télécharger →</a>
          </div>
          <p className="cv-note">Disponible dès janvier 2027 · 12 ou 24 mois · Île-de-France</p>
        </div>
      </div>
      <nav className="footer-legal" aria-label="Liens de pied de page">
        <Link to="/mentions-legales">Mentions légales</Link>
        <a href="/#contact">Contact</a>
        <a href="/#projets">Projets</a>
        <a href="/#certificats">Certificats</a>
      </nav>
      <div className="footer-bottom">
        <span>Tous droits réservés.</span>
        <span className="footer-copy">© 2027 AHOUSSI Sainth-Nathan</span>
        <a className="footer-top" href="#accueil">Retour en haut ↑</a>
      </div>
    </div>
  </footer>
);

export default Footer;
