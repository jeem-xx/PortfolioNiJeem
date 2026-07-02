import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, type FormEvent } from 'react';
import { personalInfo } from '../data/portfolio';
import { FadeIn, SectionWrapper } from './SectionWrapper';

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialForm: FormState = { name: '', email: '', message: '' };

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required.';
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    errors.message = 'Message is required.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
      window.setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: MapPin, label: 'Location', value: personalInfo.location },
    { icon: Linkedin, label: 'LinkedIn', value: 'john-mark-reyes', href: personalInfo.linkedin },
    { icon: Github, label: 'GitHub', value: 'jeem-xx', href: personalInfo.github },
  ];

  return (
    <SectionWrapper id="contact">
      <FadeIn>
        <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-sky-600 uppercase dark:text-sky-400">
          Contact
        </p>
        <h2 className="section-title">Let&apos;s connect and collaborate</h2>
        <p className="section-subtitle">
          Interested in working together or discussing an opportunity? Send a message or reach out through
          any of the channels below.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <FadeIn delay={0.05} className="space-y-4">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="glass-panel flex items-start gap-4 p-5 transition-colors hover:border-sky-400/40">
                <div className="inline-flex rounded-xl bg-sky-500/10 p-3 text-sky-600 dark:text-sky-400">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              </div>
            );

            return item.href ? (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.label === 'Email' || item.label === 'Phone' ? undefined : '_blank'}
                rel={item.label === 'Email' || item.label === 'Phone' ? undefined : 'noreferrer'}
                whileHover={{ x: 4 }}
                className="focus-ring block rounded-2xl"
              >
                {content}
              </motion.a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={handleSubmit} className="glass-panel space-y-5 p-6 sm:p-8" noValidate>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                className="focus-ring w-full rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm text-slate-800 transition-colors dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
                placeholder="Your name"
              />
              {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                className="focus-ring w-full rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm text-slate-800 transition-colors dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
                placeholder="you@example.com"
              />
              {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                className="focus-ring w-full resize-none rounded-xl border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm text-slate-800 transition-colors dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100"
                placeholder="Tell me about your project or opportunity..."
              />
              {errors.message && <p className="mt-2 text-sm text-red-500">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 sm:w-auto"
            >
              <Send size={18} />
              Send Message
            </motion.button>

            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium text-emerald-600 dark:text-emerald-400"
                role="status"
              >
                Thank you! Your message has been prepared. You can also email me directly at{' '}
                {personalInfo.email}.
              </motion.p>
            )}
          </form>
        </FadeIn>
      </div>
    </SectionWrapper>
  );
}
