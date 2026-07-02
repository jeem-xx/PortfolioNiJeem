import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { navLinks } from '../data/portfolio';
import { scrollToSection } from '../hooks/useActiveSection';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  activeSection: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-stone-200/80 bg-stone-50/85 shadow-sm backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/80'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-container flex h-16 items-center justify-between sm:h-20" aria-label="Main navigation">
        <motion.button
          type="button"
          onClick={() => handleNavClick('hero')}
          whileHover={{ scale: 1.02 }}
          className="focus-ring font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50"
        >
          JMR<span className="gradient-text">.</span>
        </motion.button>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`focus-ring relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-sky-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200/80 bg-stone-50/80 text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-stone-200/80 bg-stone-50/95 backdrop-blur-xl md:hidden dark:border-slate-800/70 dark:bg-slate-950/95"
          >
            <ul className="section-container flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`focus-ring w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      activeSection === link.id
                        ? 'bg-sky-100/70 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300'
                        : 'text-slate-700 hover:bg-stone-200/70 dark:text-slate-300 dark:hover:bg-slate-900'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
