import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import DevSetup from './components/DevSetup';
import GitHub from './components/GitHub';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <DevSetup />
          <GitHub />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
