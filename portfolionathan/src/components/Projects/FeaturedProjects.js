import React from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../../data/content';
import bridgeImage from '../../Images/Projets/magicCards.avif';
import analyticsImage from '../../Images/Projets/todolist.png';
import sparqlImage from '../../Images/Projets/knowledge.jpg';

const PROJECTS = [
  {
    tag: '01 / Computer vision',
    badge: 'Détection / Live',
    title: 'Bridge_IA',
    text: 'Reconnaître les cartes de bridge en direct, filtrer les détections et exporter les résultats validés.',
    stack: 'Python · YOLOv8 · OpenCV',
    metric: '77 classes',
    metricLabel: 'cartes et enchères configurées',
    image: bridgeImage,
    alt: 'Cartes à jouer, projet Bridge_IA de reconnaissance visuelle',
  },
  {
    tag: '02 / Data analytics',
    badge: 'Candidatures / Analytics',
    title: 'Alternance Analytics',
    text: 'Transformer un suivi de candidatures en un tableau de bord pour comprendre les réponses et les tendances.',
    stack: 'Power BI · DAX · Power Query',
    metric: '10 axes',
    metricLabel: "d'analyse documentés",
    image: analyticsImage,
    alt: 'Suivi de candidatures, projet Alternance Analytics',
  },
  {
    tag: '03 / Knowledge graph',
    badge: 'Wikidata / RDF',
    title: 'Exploration SPARQL',
    text: "Interroger un graphe patrimonial, l'enrichir avec Wikidata et visualiser les styles architecturaux.",
    stack: 'React · SPARQL · Chart.js',
    metric: '4 requêtes',
    metricLabel: "de la liaison à l'agrégation",
    image: sparqlImage,
    alt: 'Graphe de connaissances, projet Exploration SPARQL',
  },
];

const FeaturedProjects = () => (
  <section className="section" id="projets">
    <div className="wrap">
      <p className="eyebrow">Projets phares</p>
      <h2 className="section-title">Moins de promesses. Plus de concret.</h2>
      <p className="section-intro">
        Trois explorations entre vision par ordinateur, analyse et données connectées.
      </p>
      <div className="cards">
        {PROJECTS.map((project) => (
          <article className="card" key={project.title}>
            <div className="card-media">
              <img src={project.image} alt={project.alt} loading="lazy" />
              <span className="card-badge">{project.badge}</span>
            </div>
            <div className="card-body">
              <span className="card-tag">{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <span className="card-stack">{project.stack}</span>
              <div className="card-metric">
                <b>{project.metric}</b>
                <span>{project.metricLabel}</span>
              </div>
              <a className="card-link" href={LINKS.github} target="_blank" rel="noreferrer">
                Explorer sur GitHub &gt;
              </a>
            </div>
          </article>
        ))}
      </div>
      <p style={{ marginTop: 36 }}>
        <Link className="btn btn-dark" to="/projects">Tous mes projets</Link>
      </p>
    </div>
  </section>
);

export default FeaturedProjects;
