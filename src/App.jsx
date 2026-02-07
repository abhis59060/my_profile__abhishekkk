import React from 'react';
import MatrixRain from './components/MatrixRain';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
      {/* Hacker Effects */}
      <MatrixRain />
      <div className="scanlines"></div>
      <div className="crt-flicker"></div>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Certificates />
        <Contact />
      </main>
      <footer className="footer">
        <p>&lt;/&gt; WITH ❤️ BY ABHISHEK_TIWARY | SECURE_CONNECTION_ESTABLISHED</p>
      </footer>
    </div>
  );
}

export default App;