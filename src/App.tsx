import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import TechMarquee from './components/TechMarquee';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [portfolioTab, setPortfolioTab] = useState<'projects' | 'certificates' | 'tech'>('projects');

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-400/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About onSelectPortfolioTab={(tab) => setPortfolioTab(tab)} />
        <Experience />
        <TechMarquee />
        <Portfolio activeTab={portfolioTab} setActiveTab={setPortfolioTab} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
