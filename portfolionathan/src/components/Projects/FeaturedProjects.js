import React from 'react';
import { Link } from 'react-router-dom';
import { LINKS } from '../../data/content';
import bridgeImage from '../../Images/Projets/BridgeBlog.jpg';
import sparqlImage from '../../Images/Projets/Church.jpg';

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
    alt: 'Cartes de bridge, projet Bridge_IA de reconnaissance visuelle',
  },
  {
    tag: '02 / Data analytics',
    badge: 'Candidatures / Analytics',
    title: 'Alternance Analytics',
    text: 'Transformer un suivi de candidatures en un tableau de bord pour comprendre les réponses et les tendances.',
    stack: 'Power BI · DAX · Power Query',
    metric: '10 axes',
    metricLabel: "d'analyse documentés",
    dashboard: true,
    alt: 'Tableau de bord Power BI du suivi de candidatures',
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
    alt: 'Église, graphe patrimonial du projet Web Sémantique et Exploration SPARQL',
  },
];

const DashboardVisual = () => (
  <svg className="dashboard-visual" viewBox="0 0 480 190" role="img" aria-label="Tableau de bord Power BI du suivi de candidatures">
    <rect width="480" height="190" fill="#dfe7f2" />
    <text x="18" y="28" className="dashboard-label">CANDIDATURES / ANALYTICS</text>
    {[34,58,82,104,44,68,96,40].map((h,i)=>(
      <rect key={i} x={52+i*48} y={160-h} width="24" height={h} fill="#3d4a63" />
    ))}
    <line x1="36" y1="160" x2="444" y2="160" stroke="#3d4a63" strokeWidth="2" />
  </svg>
);

const FeaturedProjects = () => (
  <section className="section projects-section" id="projets">
    <div className="wrap">
      <h2 className="section-title two-lines"><span>Moins de promesses.</span><span>Plus de concret.</span></h2>
      <p className="section-intro">
        Trois explorations entre vision par ordinateur, analyse et données connectées.
      </p>
      <div className="cards project-cards">
        {PROJECTS.map((project) => (
          <article className="card featured-project" key={project.title}>
            <div className="card-media">
              {project.dashboard ? <DashboardVisual /> : <img src={project.image} alt={project.alt} loading="lazy" />}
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
