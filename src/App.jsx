import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Experience from './components/Experience';
import Thoughts from './components/Thoughts';
import Terminal from './components/Terminal';
import Contact from './components/Contact';
import ContributionGraph from './components/ContributionGraph';

function App() {
  return (
    <div className="min-h-screen bg-surface text-snow">
      <Navigation />
      <main className="container-page py-12 space-y-16">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Education />
                <Experience />
                <Thoughts />
                <ContributionGraph />
                <Terminal />
                <Contact />
              </>
            }
          />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
