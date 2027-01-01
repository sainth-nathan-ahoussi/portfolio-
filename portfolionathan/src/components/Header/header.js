import React, { useState } from 'react';
import { LINKS } from '../../data/content';

const NAV = [
  ['À propos', '/#a-propos'],
  ['Stack', '/#stack'],
  ['Projets', '/#projets'],
  ['Certificats', '/#certificats'],
  ['Parcours', '/#parcours'],
  ['Passions', '/#passions'],
  ['Contact', '/#contact'],
];

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a className="logo" href="/" aria-label="Sainth-Nathan Ahoussi, accueil">S<em>N</em></a>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Fermer' : 'Menu'}
        </button>
        <nav className={open ? 'nav open' : 'nav'} aria-label="Navigation principale">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn btn-primary" href={LINKS.cv} download onClick={() => setOpen(false)}>CV PDF</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
