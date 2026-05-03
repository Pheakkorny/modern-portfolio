import React, { useEffect } from 'react';
import { ThemeProvider } from './context/themeContext/ThemeContext';
import Navbar from './components/layout/navbar/Navbar';
import Hero from './components/sections/hero/Hero';
import About from './components/sections/about/About';
import Experience from './components/sections/experience/Experience';
import Projects from './components/sections/projects/Projects';
import Contact from './components/sections/contact/Contact';
import SEO from './components/common/SEO/SEO';
import './styles/global.css';

const App: React.FC = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Cleanup
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <ThemeProvider>
      <SEO
        title="Born Pheakkorny - Frontend Developer & Designer"
        description="Professional portfolio of Born Pheakkorny showcasing web development projects, skills, and experience in React, TypeScript, and modern web technologies."
        keywords="Born Pheakkorny, portfolio, web developer, react developer, typescript, javascript, frontend developer, full stack developer, UI/UX designer"
        author="Born Pheakkorny"
        image="/favicon.svg"
        url="https://yourportfolio.com"
      />
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <footer style={{
          padding: '2rem',
          textAlign: 'center',
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-secondary)',
          color: 'var(--text-secondary)'
        }}>
          <p>&copy; 2024 Your Portfolio. All rights reserved.</p>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;