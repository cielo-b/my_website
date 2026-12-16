import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiLock, FiArrowRight } from 'react-icons/fi';
import { Icon } from './Icon';
import { privateSystems } from '../data/portfolioData';

const Portfolio: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      window.scrollTo({ top: element.offsetTop - 72, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="portfolio"
      className="section-padding bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200/70 dark:border-zinc-900"
    >
      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="section-eyebrow">02 / Production Work</span>
            <h2 className="section-title">Private &amp; enterprise systems.</h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Most of my work lives inside private enterprise, government, and IoT production environments. Below is a high-level overview of systems I currently build and maintain.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 font-mono text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
            <Icon icon={FiLock} className="w-3.5 h-3.5 text-emerald-500" />
            <span>NDA &amp; Private Repos</span>
          </div>
        </motion.div>

        {/* Production Systems Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {privateSystems.map((sys, index) => (
            <motion.article
              key={sys.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="surface-card surface-card-hover p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {sys.domain}
                  </span>
                  <Icon icon={FiLock} className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                </div>

                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white leading-snug">
                  {sys.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {sys.summary}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/70">
                <div className="flex flex-wrap gap-1.5">
                  {sys.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {sys.scope}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Private walkthrough note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 surface-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Need a deeper technical walkthrough or architecture samples for a role or project?
          </p>
          <button
            type="button"
            onClick={scrollToContact}
            className="btn-secondary shrink-0"
          >
            Request Private Walkthrough
            <Icon icon={FiArrowRight} className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
