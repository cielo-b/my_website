import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiLayers, FiSmartphone, FiDatabase, FiArrowRight } from 'react-icons/fi';
import { Icon } from './Icon';
import { profile, skillGroups } from '../data/portfolioData';

const categoryIcons: Record<string, React.ReactNode> = {
  Backend: <Icon icon={FiLayers} className="w-4 h-4 text-emerald-500" />,
  'DevOps & Cloud': <Icon icon={FiCode} className="w-4 h-4 text-emerald-500" />,
  'Frontend & Mobile': <Icon icon={FiSmartphone} className="w-4 h-4 text-emerald-500" />,
  'Data, Monitoring & Also': <Icon icon={FiDatabase} className="w-4 h-4 text-emerald-500" />,
};

const marqueeTech = [
  'NestJS',
  'Spring Boot',
  'Kubernetes',
  'ArgoCD',
  'Docker',
  'PostgreSQL',
  'Prometheus',
  'Grafana',
  'Next.js',
  'React Native',
  'TypeScript',
  'Laravel',
  'AWS',
  'Cloudflare',
];

const About: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.12,
    triggerOnce: true,
  });

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      window.scrollTo({ top: element.offsetTop - 72, behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="section-padding bg-white dark:bg-zinc-950 border-t border-zinc-200/70 dark:border-zinc-900 overflow-hidden">
      {/* Infinite Tech Marquee */}
      <div className="mb-16 border-y border-zinc-200/70 dark:border-zinc-900 py-4 bg-zinc-50/60 dark:bg-zinc-900/30 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <motion.div
          className="flex gap-8 whitespace-nowrap w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {[...marqueeTech, ...marqueeTech].map((tech, idx) => (
            <span
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70" />
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="container-custom" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14 space-y-3"
        >
          <span className="section-eyebrow">01 / About &amp; Stack</span>
          <h2 className="section-title">
            Engineering reliable systems from database to UI.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait & Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className="surface-card p-3 overflow-hidden"
            >
              <div className="relative aspect-[4/4] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 group">
                <img
                  src="/images/mine.jpg"
                  alt={profile.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-zinc-950/85 via-zinc-950/40 to-transparent text-white">
                  <div className="font-display font-semibold text-base">{profile.name}</div>
                  <div className="font-mono text-xs text-emerald-400">{profile.role} · {profile.location}</div>
                </div>
              </div>
            </motion.div>

            <div className="surface-card p-6 space-y-4">
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                From migrating monoliths to Kubernetes with ArgoCD to tuning PostgreSQL for thousands of daily users and integrating Android payment SDKs, I focus on systems that stay fast and observable in production.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:gap-3 transition-all"
              >
                Let&apos;s work together
                <Icon icon={FiArrowRight} className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Categorized Tech Stack Bento */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                whileHover={{ y: -4 }}
                className="surface-card surface-card-hover p-6 space-y-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                    {categoryIcons[group.category] ?? <Icon icon={FiCode} className="w-4 h-4 text-emerald-500" />}
                  </div>
                  <h3 className="font-display font-semibold text-base text-zinc-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/60 hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
