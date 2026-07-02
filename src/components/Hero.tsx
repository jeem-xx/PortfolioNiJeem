import { ArrowDown, Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import { achievements, personalInfo } from '../data/portfolio';
import { scrollToSection } from '../hooks/useActiveSection';

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden pt-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl dark:bg-sky-500/20" />
        <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl dark:bg-blue-600/15" />
      </div>

      <div className="section-container relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-4 inline-flex items-center rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-sky-700 uppercase dark:text-sky-300"
          >
            Available for opportunities
          </motion.p>

          <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{personalInfo.fullName.split(' ').slice(0, 2).join(' ')}</span>
          </h1>

          <p className="mt-4 font-display text-xl font-medium text-slate-700 sm:text-2xl dark:text-slate-300">
            {personalInfo.title}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            {personalInfo.shortIntro}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <motion.a
              href={personalInfo.resumePath}
              download
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-shadow hover:shadow-xl hover:shadow-sky-500/30"
            >
              <Download size={18} />
              Download Resume
            </motion.a>
            <motion.button
              type="button"
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur-sm transition-colors hover:border-sky-400 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-sky-500 dark:hover:text-sky-300"
            >
              <Mail size={18} />
              Contact Me
            </motion.button>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {achievements.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.08 }}
                className="glass-panel p-4 text-center"
              >
                <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {item.value}
                  {item.suffix}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md"
        >
          <div className="relative">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-panel overflow-hidden p-3"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-5xl font-bold text-white shadow-2xl shadow-sky-500/30">
                    JMR
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/80 to-transparent p-6 pt-16">
                  <p className="font-display text-lg font-semibold text-white">{personalInfo.fullName}</p>
                  <p className="text-sm text-slate-300">{personalInfo.title}</p>
                </div>
              </div>
            </motion.div>
            <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full border border-sky-500/30" />
            <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full border border-blue-500/20" />
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="focus-ring absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 sm:flex dark:text-slate-400"
        aria-label="Scroll to about section"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={18} />
        </motion.span>
      </motion.button>
    </section>
  );
}
