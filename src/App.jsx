import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import TimelineSection from './components/TimelineSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CERTIFICATION_ITEMS, EDUCATION_ITEMS, EXPERIENCE_ITEMS } from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  useScrollReveal();

  return (
    <>
      <div className="mesh-bg">
        <div className="blob blob-purple" />
        <div className="blob blob-orange" />
        <div className="blob blob-cyan" />
      </div>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Skills />

      <TimelineSection
        id="experience"
        sectionClass="experience-section"
        subtitle="Work History"
        title="Internship Experience"
        items={EXPERIENCE_ITEMS}
      />

      <Projects />

      <TimelineSection
        id="certifications"
        sectionClass="certifications-section"
        subtitle="Verified Credentials"
        title="Certifications & Training"
        items={CERTIFICATION_ITEMS}
      />

      <TimelineSection
        id="education"
        sectionClass="education-section"
        subtitle="Academic Milestones"
        title="Education History"
        items={EDUCATION_ITEMS}
      />

      <Contact />
      <Footer />
    </>
  );
}
