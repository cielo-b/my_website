import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate, AnimatePresence } from 'framer-motion';
import Typewriter from 'typewriter-effect';
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiTwitter, FiMail, FiMapPin, FiTerminal } from 'react-icons/fi';
import { Icon } from './Icon';
import { profile, typedStrings } from '../data/portfolioData';

type TerminalTab = 'profile' | 'whoami' | 'stack' | 'contact';

const terminalOutputs: Record<Exclude<TerminalTab, 'profile'>, string[]> = {
  whoami: [
    'Regis Dieu Merci Irumva — Backend & DevOps Engineer',
    'Based in Kigali, Rwanda (CAT & European hours)',
    'Strongest at the seam between backend & infrastructure.',
  ],
  stack: [
    'Backend  : NestJS, Spring Boot, Laravel, Django, FastAPI',
    'DevOps   : Kubernetes, ArgoCD, Docker, Jenkins, AWS',
    'Data/Obs : PostgreSQL, Redis, Prometheus, Grafana',
    'Frontend : Next.js, React, React Native, TypeScript',
  ],
  contact: [
    `Email  : ${profile.email}`,
    `Phone  : ${profile.phone}`,
    'GitHub : github.com/cielo-b',
    'Hours  : CAT & European timezones',
  ],
};

const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TerminalTab>('profile');

  // 60fps cursor spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(16, 185, 129, 0.12), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 72, behavior: 'smooth' });
    }
  };

  const tabs: { id: TerminalTab; label: string }[] = [
    { id: 'profile', label: 'profile.ts' },
    { id: 'whoami', label: 'whoami' },
    { id: 'stack', label: 'stack' },
    { id: 'contact', label: 'contact' },
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-zinc-50 dark:bg-zinc-950"
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-light dark:bg-grid-dark bg-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_30%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Interactive Cursor Spotlight */}
      <motion.div
        style={{ background: spotlight }}
        className="absolute inset-0 pointer-events-none hidden md:block"
      />

      {/* Ambient top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-xs font-mono text-zinc-700 dark:text-zinc-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{profile.availability}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-zinc-900 dark:text-white leading-[1.08]">
                {profile.name}
                <span className="text-emerald-500">.</span>
              </h1>

              <div className="flex items-center gap-2 font-mono text-base sm:text-lg text-emerald-600 dark:text-emerald-400 min-h-[2rem]">
                <span className="text-zinc-400 dark:text-zinc-600 select-none">$</span>
                <Typewriter
                  options={{
                    strings: typedStrings,
                    autoStart: true,
                    loop: true,
                    deleteSpeed: 28,
                    delay: 55,
                  }}
                />
              </div>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
                {profile.bio}
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('portfolio')}
                className="btn-primary"
              >
                View Production Work
                <Icon icon={FiArrowRight} className="w-4 h-4" />
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="/resume.pdf"
                download="IRUMVA_Regis_Dieu_Merci_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Icon icon={FiDownload} className="w-4 h-4" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Socials & Location */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="pt-4 flex flex-wrap items-center gap-5 text-sm text-zinc-500 dark:text-zinc-400"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                <Icon icon={FiMapPin} className="w-3.5 h-3.5 text-emerald-500" />
                {profile.location}
              </span>
              <span className="h-3.5 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:inline-block" />
              <div className="flex items-center gap-3">
                {[
                  { href: profile.socials.github, label: 'GitHub', icon: FiGithub },
                  { href: profile.socials.linkedin, label: 'LinkedIn', icon: FiLinkedin },
                  { href: profile.socials.twitter, label: 'Twitter', icon: FiTwitter },
                  { href: `mailto:${profile.email}`, label: 'Email', icon: FiMail },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    whileHover={{ y: -2, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
                  >
                    <Icon icon={social.icon} className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Terminal / Engineer Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="surface-card overflow-hidden shadow-xl shadow-zinc-900/5 dark:shadow-black/40">
              {/* Window chrome + Interactive tabs */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-zinc-900">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <Icon icon={FiTerminal} className="w-3 h-3 text-emerald-500" />
                  regis@kigali
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  zsh
                </span>
              </div>

              {/* Command Tabs */}
              <div className="flex items-center gap-1 px-3 py-2 border-b border-zinc-200/70 dark:border-zinc-800/70 bg-zinc-50/80 dark:bg-zinc-950/50 overflow-x-auto">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-2.5 py-1 rounded-md font-mono text-[11px] transition-colors ${
                        isActive
                          ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                          : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="terminalTabPill"
                          className="absolute inset-0 rounded-md bg-emerald-500/10 border border-emerald-500/20"
                          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Output Body */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-700 dark:text-zinc-300 min-h-[220px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'profile' ? (
                    <motion.div
                      key="profile"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-3"
                    >
                      <div>
                        <span className="text-emerald-600 dark:text-emerald-400">const</span>{' '}
                        <span className="text-zinc-900 dark:text-white font-semibold">engineer</span> = {'{'}
                      </div>
                      <div className="pl-4 space-y-1.5">
                        <div>
                          <span className="text-zinc-500">name:</span>{' '}
                          <span className="text-amber-600 dark:text-amber-300">&apos;{profile.name}&apos;</span>,
                        </div>
                        <div>
                          <span className="text-zinc-500">focus:</span>{' '}
                          <span className="text-amber-600 dark:text-amber-300">
                            [&apos;Backend&apos;, &apos;Kubernetes&apos;, &apos;GitOps&apos;]
                          </span>,
                        </div>
                        <div>
                          <span className="text-zinc-500">stack:</span>{' '}
                          <span className="text-amber-600 dark:text-amber-300">
                            [&apos;NestJS&apos;, &apos;Spring Boot&apos;, &apos;ArgoCD&apos;, &apos;Next.js&apos;]
                          </span>,
                        </div>
                        <div>
                          <span className="text-zinc-500">current:</span>{' '}
                          <span className="text-amber-600 dark:text-amber-300">
                            &apos;RMSoft (Senior Fullstack &amp; DevOps)&apos;
                          </span>,
                        </div>
                        <div>
                          <span className="text-zinc-500">openToWork:</span>{' '}
                          <span className="text-emerald-600 dark:text-emerald-400">true</span>,
                        </div>
                      </div>
                      <div>{'}'};</div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-2.5"
                    >
                      <div className="text-zinc-400 dark:text-zinc-500">
                        <span className="text-emerald-500">$</span> {activeTab}
                      </div>
                      <div className="space-y-1.5 pt-1">
                        {terminalOutputs[activeTab].map((line) => (
                          <div key={line} className="text-zinc-700 dark:text-zinc-200">
                            {line}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Metrics Footer */}
              <div className="grid grid-cols-3 border-t border-zinc-200/80 dark:border-zinc-800/80 divide-x divide-zinc-200/80 dark:divide-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-900/40">
                <div className="p-4 text-center">
                  <div className="font-display font-bold text-xl text-zinc-900 dark:text-white">5+</div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5">Years Exp</div>
                </div>
                <div className="p-4 text-center">
                  <div className="font-display font-bold text-xl text-zinc-900 dark:text-white">Prod</div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5">GovTech &amp; IoT</div>
                </div>
                <div className="p-4 text-center">
                  <div className="font-display font-bold text-xl text-emerald-600 dark:text-emerald-400">NDA</div>
                  <div className="text-[11px] font-mono text-zinc-500 mt-0.5">Private Work</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
