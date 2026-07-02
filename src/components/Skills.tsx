import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

const iconMap: Record<string, string> = {
  'Java': 'devicon-java-plain colored',
  'C#': 'devicon-csharp-plain colored',
  'HTML': 'devicon-html5-plain colored',
  'CSS': 'devicon-css3-plain colored',
  'JavaScript': 'devicon-javascript-plain colored',
  'Bootstrap': 'devicon-bootstrap-plain colored',
  'React': 'devicon-react-original colored',
  'TypeScript': 'devicon-typescript-plain colored',
  'Vite': 'devicon-vitejs-plain colored',
  'Tailwind CSS': 'devicon-tailwindcss-plain colored',
  'Framer Motion': 'devicon-framermotion-original colored',
  'SQL Server': 'devicon-microsoftsqlserver-plain colored',
  'T-SQL': 'devicon-microsoftsqlserver-plain colored',
};

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.5, y: 16 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 280, damping: 18 },
  },
};

function SkillIcon({ name }: { name: string }) {
  const iconClass = iconMap[name];
  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.12, y: -4 }}
      className="flex flex-col items-center gap-2 rounded-xl bg-stone-50/80 p-3 shadow-sm transition-shadow hover:shadow-md dark:bg-slate-800/60"
    >
      {iconClass ? (
        <i className={`${iconClass} text-4xl`} />
      ) : (
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 text-xs font-bold text-sky-600 dark:text-sky-400">
          {name.slice(0, 2).toUpperCase()}
        </span>
      )}
      <span className="text-center text-xs font-medium leading-tight text-slate-700 dark:text-slate-300">
        {name}
      </span>
    </motion.div>
  );
}

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-stone-200/50 dark:bg-slate-900/40">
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
            <motion.div
              className="grid grid-cols-3 gap-3"
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              {category.skills.map((skill) => (
                <SkillIcon key={skill.name} name={skill.name} />
              ))}
            </motion.div>
          </FadeIn>
        ))}
      </div>
    </SectionWrapper>
  );
}
