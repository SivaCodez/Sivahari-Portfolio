import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <div className="ambient-bg" aria-hidden="true">
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>

      <main className="page-shell">
        <Sidebar theme={theme} onToggleTheme={handleToggleTheme} />

        <div className="main-content">
          <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

          {activeTab === 'about' && <About />}
          {activeTab === 'skills' && <Skills />}
          {activeTab === 'projects' && <Projects />}
          {activeTab === 'certificates' && <Certificates />}
          {activeTab === 'contact' && <Contact />}

          <Footer />
        </div>
      </main>
    </>
  );
}
