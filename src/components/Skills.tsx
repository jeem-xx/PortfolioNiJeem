import { skillCategories } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

function SkillTag({ name }: { name: string }) {
  return (
    <span className="inline-block rounded-full bg-sky-500/10 px-3 py-1 text-sm font-medium text-sky-700 dark:text-sky-300">
      {name}
    </span>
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
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <SkillTag key={skill.name} name={skill.name} />
              ))}
            </div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
