import React from 'react';
import cinemaImage from '../../Images/Hobbies/camera.png';
import gameImage from '../../Images/Hobbies/jeu.png';
import guitarImage from '../../Images/Hobbies/guitare.png';

const PASSIONS = [
  {
    code: '24 FPS',
    title: 'Cinéma',
    text: 'Le sens du détail, le rythme et les histoires qui restent.',
    image: cinemaImage,
    alt: 'Caméra de cinéma',
  },
  {
    code: 'NEW GAME',
    title: 'Jeu vidéo',
    text: 'Explorer des mondes, comprendre leurs règles, relever le défi.',
    image: gameImage,
    alt: 'Manette de jeu vidéo',
  },
  {
    code: '6 CORDES',
    title: 'Guitare',
    text: 'Chercher le bon accord. Écouter, répéter, trouver le rythme.',
    image: guitarImage,
    alt: 'Guitare',
  },
];

const Hobbies = () => (
  <section className="section passions" id="passions">
    <div className="wrap">
      <p className="eyebrow">Passions</p>
      <h2 className="section-title">Pas que des lignes de commande.</h2>
      <p className="section-intro">Les univers qui nourrissent ma créativité.</p>
      <div className="cards">
        {PASSIONS.map((passion) => (
          <article className="card" key={passion.title}>
            <div className="card-media">
              <img src={passion.image} alt={passion.alt} loading="lazy" />
              <span className="card-badge">{passion.code}</span>
            </div>
            <div className="card-body">
              <span className="passion-code">{passion.code}</span>
              <h3>{passion.title}</h3>
              <p>{passion.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Hobbies;
