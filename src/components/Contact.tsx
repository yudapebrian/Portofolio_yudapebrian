import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Video, MapPin, Copy, Check } from 'lucide-react';
import { LinkedInIcon, YouTubeIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

const contactLinks = [
  {
    name: 'LinkedIn',
    href: portfolioData.linkedin,
    icon: LinkedInIcon,
    hoverClass: 'hover:border-sky-400/50 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] hover:text-sky-400',
    iconColor: 'text-sky-400',
    external: true,
  },
  {
    name: 'Email',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.email}`,
    icon: Mail,
    hoverClass: 'hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] hover:text-cyan-400',
    iconColor: 'text-cyan-400',
    external: true,
  },
  {
    name: 'YouTube',
    href: portfolioData.youtube,
    icon: YouTubeIcon,
    hoverClass: 'hover:border-rose-400/50 hover:shadow-[0_0_20px_rgba(251,113,133,0.25)] hover:text-rose-400',
    iconColor: 'text-rose-400',
    external: true,
  },
  {
    name: 'TikTok',
    href: portfolioData.tiktok,
    icon: Video,
    hoverClass: 'hover:border-emerald-400/50 hover:shadow-[0_0_20px_rgba(52,211,153,0.25)] hover:text-emerald-400',
    iconColor: 'text-emerald-400',
    external: true,
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback jika clipboard tidak tersedia
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full min-h-[65vh] bg-black py-24 px-6 flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h2 className="font-sans font-black text-4xl md:text-5xl text-white tracking-tight">
          Contact
        </h2>
        <div className="w-28 h-0.5 rounded-full bg-cyan-400 mx-auto mt-3 mb-6" />

        <p className="font-mono text-xs sm:text-sm text-gray-400 mb-3">
          Tertarik untuk berkolaborasi atau berdiskusi mengenai peluang kerja di bidang broadcast, livestream, multimedia, maupun IT?
        </p>

        <div className="inline-flex flex-wrap items-center justify-center gap-2 font-mono text-xs text-gray-500 mb-10">
          <MapPin size={13} className="text-cyan-400" />
          <span>{portfolioData.location} • {portfolioData.email}</span>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-white/10 text-gray-300 hover:text-cyan-400 border border-white/10 transition-colors cursor-pointer"
            title="Salin alamat email"
          >
            {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
            <span>{copied ? 'Disalin' : 'Salin'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className={`px-6 py-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/10 font-mono text-xs sm:text-sm text-gray-200 flex items-center gap-2.5 transition-all duration-300 hover:-translate-y-0.5 ${item.hoverClass}`}
              >
                <Icon size={18} className={item.iconColor} />
                <span>{item.name}</span>
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
