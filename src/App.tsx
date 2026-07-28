import { useState, useEffect, useCallback } from 'react';
import NavBar from './sections/NavBar';
import Hero from './sections/Hero';
import About from './sections/About';
import Blog from './sections/Blog';
import CompanyAnalysis from './sections/CompanyAnalysis';
import MarketResearch from './sections/MarketResearch';
import AIFoBD from './sections/AIFoBD';
import Resources from './sections/Resources';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import BackToTop from './sections/BackToTop';
import './App.css';

const sectionIds = ['home', 'about', 'blog', 'company-analysis', 'market-research', 'ai-for-bd', 'resources', 'contact'];

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 70; // navbar height
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 100;
      let current = 'home';

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollY >= offsetTop && scrollY < offsetTop + offsetHeight) {
            current = id;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <NavBar activeSection={activeSection} onNavigate={handleNavigate} />
      <main>
        <Hero />
        <About />
        <Blog />
        <CompanyAnalysis />
        <MarketResearch />
        <AIFoBD />
        <Resources />
        <Contact />
      </main>
      <Footer onNavigate={handleNavigate} />
      <BackToTop />
    </div>
  );
}

export default App;
