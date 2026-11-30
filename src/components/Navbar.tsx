import { useState, useEffect } from 'react';
import { Home, User, Briefcase, FolderOpen, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Journey', icon: Briefcase },
  { id: 'portofolio', label: 'Portfolio', icon: FolderOpen },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-4 lg:bottom-auto lg:top-4 left-1/2 -translate-x-1/2 w-[92%] sm:w-4/5 lg:w-3/4 max-w-5xl z-50 bg-[#292929]/60 backdrop-blur-md rounded-3xl border border-white/10 shadow-lg px-4 sm:px-6 py-2.5 lg:py-3"
    >
      <div className="flex items-center justify-around lg:justify-between">
        {/* Brand (desktop only) */}
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="hidden lg:block font-mono text-gray-400 hover:text-white text-sm tracking-widest transition-colors cursor-pointer"
        >
          Yuda.dev
        </button>

        {/* Links */}
        <div className="flex items-center justify-around w-full lg:w-auto lg:gap-7">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                aria-label={item.label}
                className={`relative flex items-center gap-2 px-3 py-1.5 lg:px-1 lg:py-1 rounded-2xl lg:rounded-none transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#e5e5e5] bg-white/10 lg:bg-transparent drop-shadow-[0_0_2px_#dadada]'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <Icon size={16} />
                <span className="hidden lg:inline font-mono text-xs tracking-widest">
                  {item.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="hidden lg:block absolute -bottom-1 left-0 right-0 h-[1px] bg-[#22d3ee]/60"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
