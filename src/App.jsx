import React from 'react';
import useReveal from './hooks/useReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import ProjectGallery from './components/gallery/ProjectGallery';
import About from './components/About';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <ProjectGallery />
        <About />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
