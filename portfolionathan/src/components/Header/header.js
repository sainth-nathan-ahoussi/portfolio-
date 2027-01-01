import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import logoNa from '../../Images/logo-na.png';

const NAV = [
  ['À propos', '/#a-propos'],
  ['Stack', '/#stack'],
  ['Projets', '/#projets'],
  ['Parcours', '/#parcours'],
  ['Contact', '/#contact'],
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <header className={pathname === '/' ? 'header' : 'header header-solid'}>
      <div className="wrap header-inner">
        <a className="logo" href="/" aria-label="Sainth-Nathan Ahoussi, accueil"><img src={logoNa} alt="" /></a>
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
          <a className="btn btn-contact" href="/#contact" onClick={() => setOpen(false)}>Me contacter</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
