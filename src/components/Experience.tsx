import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiDownload, FiBookOpen } from 'react-icons/fi';
import { Icon } from './Icon';
import { experiences, education } from '../data/portfolioData';

const Experience: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.08,
    triggerOnce: true,
  });

  return (
    <section
      id="experience"
      className="section-padding bg-white dark:bg-zinc-950 border-t border-zinc-200/70 dark:border-zinc-900"
    >
      <div className="container-custom" ref={ref}>
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Sticky Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-5"
          >
            <span className="section-eyebrow">03 / Experience &amp; Education</span>
            <h2 className="section-title">Where I&apos;ve built &amp; led.</h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              From Kubernetes &amp; ArgoCD migrations at RMSoft to media MIS at TV1, national TVET platforms, and IoT vending SDKs.
            </p>
            <a
              href="/resume.pdf"
              download="IRUMVA_Regis_Dieu_Merci_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Icon icon={FiDownload} className="w-4 h-4" />
              Download Full Resume
            </a>
          </motion.div>

          {/* Right Vertical Timeline + Education */}
          <div className="lg:col-span-8 space-y-12">
            <div className="relative pl-6 sm:pl-8 border-l border-zinc-200 dark:border-zinc-800 space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.year}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="relative surface-card surface-card-hover p-6 space-y-3"
                >
                  <span
                    className={`absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full ring-4 ring-white dark:ring-zinc-950 ${
                      exp.current ? 'bg-emerald-500' : 'bg-zinc-300 dark:bg-zinc-700'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      {exp.year}
                    </span>
                    <div className="flex items-center gap-2">
                      {exp.type && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400">
                          {exp.type}
                        </span>
                      )}
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          Current
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-white">
                      {exp.title}
                    </h3>
                    <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      {exp.company}
                    </div>
                  </div>

                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {exp.description}
                  </p>

                  {exp.highlights && (
                    <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400 list-disc pl-4">
                      {exp.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {exp.tags && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500">
                <Icon icon={FiBookOpen} className="w-3.5 h-3.5 text-emerald-500" />
                <span>Education</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {education.map((edu) => (
                  <div key={edu.program} className="surface-card p-5 space-y-1.5">
                    <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      {edu.period}
                    </div>
                    <h4 className="font-display font-semibold text-base text-zinc-900 dark:text-white">
                      {edu.program}
                    </h4>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      {edu.institution}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
