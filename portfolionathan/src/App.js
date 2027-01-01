import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Marquee from './components/Marquee/Marquee';
import Header from './components/Header/header';
import Hero from './components/Hero/Hero';
import Presentation from './components/Presentation/presentation';
import Skillset from './components/Skillset/skillset';
import FeaturedProjects from './components/Projects/FeaturedProjects';
import Certifications from './components/Certifications/Certification';
import Experience from './components/Experience/experience';
import Hobbies from './components/Hobbies/hobbies';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/footer';
import Projects from './components/Projects/Projects';
import LegalMentions from './components/MentionsLégales/LegalMentions';
import BackgroundMusic from './components/BackgroundMusic';
import { LINKS } from './data/content';

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

const Home = () => (
  <>
    <Hero />
    <Presentation />
    <Skillset />
    <FeaturedProjects />
    <Certifications />
    <Experience />
    <Hobbies />
    <Contact />
  </>
);

const MobileBar = () => (
  <div className="mobile-bar">
    <a className="bar-cv" href={LINKS.cv} download>CV PDF</a>
    <a className="bar-contact" href="/#contact">Me contacter</a>
  </div>
);

function App() {
  return (
    <Router>
      <ScrollToHash />
      <Marquee />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<div className="projects-page"><Projects /></div>} />
          <Route path="/mentions-legales" element={<div className="wrap legal-page"><LegalMentions /></div>} />
        </Routes>
      </main>
      <Footer />
      <BackgroundMusic />
      <MobileBar />
    </Router>
  );
}

export default App;
