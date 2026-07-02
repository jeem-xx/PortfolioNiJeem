import { Briefcase, GraduationCap } from 'lucide-react';
import { aboutMe } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

export function About() {
  return (
    <SectionWrapper id="about">
      <FadeIn>
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
          About Me
        </p>
        <h2 className="section-title">Learning, building, and growing in technology.</h2>
        <p className="section-subtitle">{aboutMe.summary}</p>
      </FadeIn>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <FadeIn delay={0.1} className="glass-panel p-6 sm:p-8">
          <div className="mb-4 inline-flex rounded-xl bg-sky-500/10 p-3 text-sky-600 dark:text-sky-400">
            <Briefcase size={22} />
          </div>
          <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">
            {aboutMe.experience.role}
          </h3>
          <p className="mt-1 text-sm font-medium text-sky-600 dark:text-sky-400">
            {aboutMe.experience.company} · {aboutMe.experience.period}
          </p>
          <ul className="mt-5 space-y-3">
            {aboutMe.experience.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>

        <div className="space-y-6">
          <FadeIn delay={0.15} className="glass-panel p-6 sm:p-8">
            <div className="mb-4 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-600 dark:text-blue-400">
              <GraduationCap size={22} />
            </div>
            <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50">Education</h3>
            <div className="mt-5 space-y-5">
              {aboutMe.education.map((item) => (
                <div key={item.degree} className="border-l-2 border-sky-500/40 pl-4">
                  <p className="font-medium text-slate-800 dark:text-slate-200">{item.degree}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {item.school} · {item.period}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="glass-panel p-6 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">Career Goal</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{aboutMe.goal}</p>
          </FadeIn>
        </div>
      </div>
    </SectionWrapper>
  );
}
