import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader/Loader';
import CustomCursor from './components/CustomCursor/CustomCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Timeline from './components/Timeline/Timeline';
import Contact from './components/Contact/Contact';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="app-container">
      {/* Dynamic Cursor */}
      <CustomCursor />

      {/* Screen Page Pre-Loader */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader finishLoading={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Sections */}
      {!isLoading && (
        <>
          <Navbar />
          <main> 
            <Hero />
            <Skills />
            <Projects />
            <Timeline />
            <Contact />
          </main>
          
          {/* Subtle footer */}
          <footer className="portfolio-footer">
            <p>&copy; {new Date().getFullYear()} Md. Arifin Haque Siyam. All Rights Reserved.</p>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
