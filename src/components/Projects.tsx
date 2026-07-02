import { FolderKanban } from 'lucide-react';
import { motion } from 'framer-motion';
import { projects } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <FadeIn>
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
          Projects
        </p>
        <h2 className="section-title">Selected work & capstone projects</h2>
        <p className="section-subtitle">
          Front-end development projects showcasing responsive design, clean UI implementation, and
          user-centered experiences across web platforms.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <FadeIn key={project.title} delay={index * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group glass-panel relative h-full overflow-hidden p-6 sm:p-8"
            >
              <div
                className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-br ${project.gradient} opacity-80 transition-opacity group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="mb-5 inline-flex rounded-xl bg-white/80 p-3 text-sky-600 shadow-sm dark:bg-slate-950/70 dark:text-sky-400">
                  <FolderKanban size={22} />
                </div>
                <p className="text-sm font-medium text-sky-600 dark:text-sky-400">{project.role}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-slate-50">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>
              </div>
            </motion.article>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
