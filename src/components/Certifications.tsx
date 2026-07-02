import { Award, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { certifications } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

export function Certifications() {
  return (
    <SectionWrapper id="certifications" className="bg-stone-200/50 dark:bg-slate-900/40">
      <FadeIn>
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
          Certifications
        </p>
        <h2 className="section-title">Professional development & credentials</h2>
        <p className="section-subtitle">
          Certifications and training programs that reflect my commitment to continuous learning in IT,
          analytics, and enterprise technologies.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {certifications.map((cert, index) => (
          <FadeIn key={cert.title} delay={index * 0.06}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="glass-panel flex h-full gap-4 p-5 sm:p-6"
            >
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/15 to-blue-600/15 text-sky-600 dark:text-sky-400">
                <Award size={22} />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-slate-50">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{cert.issuer}</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400">
                  <Calendar size={14} />
                  {cert.year}
                </p>
              </div>
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
