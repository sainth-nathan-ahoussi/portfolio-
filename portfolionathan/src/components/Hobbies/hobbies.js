import React from 'react';

const FilmMotif = () => (
  <div className="passion-motif motif-film" aria-hidden="true">
    <span className="film-strip" />
    <span className="motif-big">24 FPS</span>
    <span className="film-line" />
    <span className="film-strip" />
  </div>
);

const GameMotif = () => (
  <div className="passion-motif motif-game" aria-hidden="true">
    <span className="motif-code">Press start / Explorer</span>
    <span className="motif-big">NEW GAME</span>
    <span className="pixel-row">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
        <i key={i} className={'px p' + (i % 3)} />
      ))}
    </span>
  </div>
);

const GuitarMotif = () => (
  <div className="passion-motif motif-guitar" aria-hidden="true">
    <span className="motif-big">6 CORDES</span>
    <span className="wave-row">
      {[14, 26, 40, 22, 34, 48, 28, 18, 38, 52, 30, 20, 42, 26, 36, 16, 32, 46, 24, 38, 20, 30, 44, 18].map((h, i) => (
        <i key={i} style={{ height: h }} />
      ))}
    </span>
  </div>
);

const PASSIONS = [
  {
    title: 'Cinéma',
    text: 'Le sens du détail, le rythme et les histoires qui restent.',
    Motif: FilmMotif,
  },
  {
    title: 'Jeu vidéo',
    text: 'Explorer des mondes, comprendre leurs règles, relever le défi.',
    Motif: GameMotif,
  },
  {
    title: 'Guitare',
    text: 'Chercher le bon accord. Écouter, répéter, trouver le rythme.',
    Motif: GuitarMotif,
  },
];

const Hobbies = () => (
  <section className="section passions" id="passions">
    <div className="wrap">
      <h2 className="section-title passions-title">Pas que des lignes de commande.</h2>
      <p className="section-intro">Les univers qui nourrissent ma créativité.</p>
      <div className="cards passion-cards">
        {PASSIONS.map(({ title, text, Motif }) => (
          <article className="card passion-card" key={title}>
            <Motif />
            <div className="card-body">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Hobbies;
