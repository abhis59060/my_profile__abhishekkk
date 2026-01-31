import React from 'react';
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
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements /> {/* Add this line */}
        <Certificates />
        <Contact />
      </main>
      <footer className="footer">
        <p>© 2026 Abhishek Tiwary. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;