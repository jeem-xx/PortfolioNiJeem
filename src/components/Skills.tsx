import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-slate-500 dark:text-slate-400">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-sky-500 to-blue-600"
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-slate-100/60 dark:bg-slate-900/40">
      <FadeIn>
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
          Skills
        </p>
        <h2 className="section-title">Technical expertise & soft skills</h2>
        <p className="section-subtitle">
          A balanced mix of programming, database management, analytics, and collaboration skills developed
          through academic projects and professional internship experience.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, categoryIndex) => (
          <FadeIn key={category.title} delay={categoryIndex * 0.05} className="glass-panel p-6">
            <h3 className="font-display mb-5 text-lg font-semibold text-slate-900 dark:text-slate-50">
              {category.title}
            </h3>
            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={categoryIndex * 0.05 + skillIndex * 0.08}
                />
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
