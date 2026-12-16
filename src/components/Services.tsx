import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiServer, FiLayout, FiSmartphone, FiCpu, FiCheck } from 'react-icons/fi';
import { Icon } from './Icon';
import { services } from '../data/portfolioData';

const serviceIcons: Record<string, React.ReactNode> = {
  backend: <Icon icon={FiServer} className="w-5 h-5 text-emerald-500" />,
  devops: <Icon icon={FiCpu} className="w-5 h-5 text-emerald-500" />,
  fullstack: <Icon icon={FiLayout} className="w-5 h-5 text-emerald-500" />,
  systems: <Icon icon={FiSmartphone} className="w-5 h-5 text-emerald-500" />,
};

const Services: React.FC = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      id="service"
      className="section-padding bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200/70 dark:border-zinc-900"
    >
      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14 space-y-3"
        >
          <span className="section-eyebrow">04 / Capabilities</span>
          <h2 className="section-title">How I can help your team ship.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="surface-card surface-card-hover p-7 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  {serviceIcons[service.id]}
                </div>
                <span className="font-mono text-xs text-zinc-400">0{index + 1}</span>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-white">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-2 pt-2 border-t border-zinc-200/70 dark:border-zinc-800/70">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-300">
                    <Icon icon={FiCheck} className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
