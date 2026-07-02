import { AnimatePresence, motion } from 'framer-motion';
import { About } from './components/About';
import { BackToTop, Footer } from './components/Footer';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { navLinks } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollVisibility } from './hooks/useScrollVisibility';
import { useTheme } from './hooks/useTheme';

function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(navLinks.map((link) => link.id));
  const showBackToTop = useScrollVisibility(500);

  return (
    <>
      <PageLoader />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
        <AnimatePresence>
          {showBackToTop && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <BackToTop />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

export default App;
