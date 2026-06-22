import { useState } from 'react';
import useDarkMode from './hooks/useDarkMode';
import LoadingScreen from './components/LoadingScreen';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Experience from './components/Experience';
import GitHubStats from './components/GitHubStats';
import CodingStats from './components/CodingStats';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDark, toggleDarkMode] = useDarkMode();
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="relative text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* High-performance canvas particle network */}
      <ParticleBackground isDark={isDark} />

      {/* Persistent Nav structure */}
      <Navbar isDark={isDark} toggleDarkMode={toggleDarkMode} />

      {/* Portfolio sections */}
      <main className="relative z-10 w-full overflow-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Experience />
        <GitHubStats />
        <CodingStats />
        <Contact />
      </main>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}
