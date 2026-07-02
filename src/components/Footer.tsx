import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolio';

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedin },
  { icon: Github, label: 'GitHub', href: personalInfo.github },
  { icon: Mail, label: 'Email', href: `mailto:${personalInfo.email}` },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200/80 bg-stone-100/80 py-10 dark:border-slate-800/70 dark:bg-slate-950/50">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            {personalInfo.fullName}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{personalInfo.title}</p>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">
            © {year} {personalInfo.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, label, href }) => (
            <motion.a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noreferrer'}
              aria-label={label}
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-slate-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-500 dark:hover:text-sky-400"
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  return (
    <motion.button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="focus-ring fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30 sm:right-8 sm:bottom-8"
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </motion.button>
  );
}
