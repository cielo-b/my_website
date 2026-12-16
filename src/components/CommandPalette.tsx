import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiArrowRight,
  FiSun,
  FiMoon,
  FiCopy,
  FiDownload,
  FiCommand,
} from 'react-icons/fi';
import { Icon } from './Icon';
import { useTheme } from '../contexts/ThemeContext';
import { profile } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  group: 'Navigation' | 'Actions';
  icon: React.ReactNode;
  action: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { theme, toggleTheme } = useTheme();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    }
    onClose();
  };

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      { id: 'nav-home', label: 'Go to Home', hint: 'Section', group: 'Navigation', icon: <Icon icon={FiArrowRight} className="w-3.5 h-3.5" />, action: () => scrollTo('home') },
      { id: 'nav-about', label: 'Go to About & Stack', hint: 'Section', group: 'Navigation', icon: <Icon icon={FiArrowRight} className="w-3.5 h-3.5" />, action: () => scrollTo('about') },
      { id: 'nav-work', label: 'Go to Production Work', hint: 'Section', group: 'Navigation', icon: <Icon icon={FiArrowRight} className="w-3.5 h-3.5" />, action: () => scrollTo('portfolio') },
      { id: 'nav-exp', label: 'Go to Experience', hint: 'Section', group: 'Navigation', icon: <Icon icon={FiArrowRight} className="w-3.5 h-3.5" />, action: () => scrollTo('experience') },
      { id: 'nav-srv', label: 'Go to Services', hint: 'Section', group: 'Navigation', icon: <Icon icon={FiArrowRight} className="w-3.5 h-3.5" />, action: () => scrollTo('service') },
      { id: 'nav-contact', label: 'Go to Contact', hint: 'Section', group: 'Navigation', icon: <Icon icon={FiArrowRight} className="w-3.5 h-3.5" />, action: () => scrollTo('contact') },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Theme',
        group: 'Actions',
        icon: <Icon icon={theme === 'dark' ? FiSun : FiMoon} className="w-3.5 h-3.5" />,
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-email',
        label: `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        group: 'Actions',
        icon: <Icon icon={FiCopy} className="w-3.5 h-3.5" />,
        action: () => {
          navigator.clipboard?.writeText(profile.email);
          onClose();
        },
      },
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        hint: 'File',
        group: 'Actions',
        icon: <Icon icon={FiDownload} className="w-3.5 h-3.5" />,
        action: () => {
          window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...navItems, ...actionItems];
  }, [theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-zinc-950/70 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg surface-card shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
              <Icon icon={FiSearch} className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command..."
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
              />
              <kbd className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-500 border border-zinc-200 dark:border-zinc-700">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        isSelected
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span className="text-zinc-400">{item.icon}</span>
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 shrink-0">
                        {item.group} · {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <Icon icon={FiCommand} className="w-3 h-3" />
                Navigate with ↑↓ and Enter
              </span>
              <span>⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
