import { motion } from 'framer-motion';
import { ArrowUpRight, Download, FolderGit2, Mail, Video } from 'lucide-react';
import { LinkedInIcon, YouTubeIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

interface AboutProps {
  onSelectPortfolioTab?: (tab: 'projects' | 'certificates' | 'tech') => void;
}

export default function About({ onSelectPortfolioTab }: AboutProps) {
  const jumpToPortfolio = (tab: 'projects' | 'certificates') => {
    onSelectPortfolioTab?.(tab);
    const el = document.getElementById('portofolio');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative w-full bg-black py-24 lg:py-28 px-6 sm:px-10 lg:px-20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Top 2-Column Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-10">
          {/* Left: Masked Portrait with Grid & Glow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 flex justify-center relative"
          >
            {/* Grid patch behind portrait */}
            <div className="absolute inset-0 bg-grid-pattern mask-radial-fade opacity-70 pointer-events-none" />
            {/* Cyan radial glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(34, 211, 238, 0.22) 0%, transparent 65%)',
                filter: 'blur(45px)',
              }}
            />

            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-[1.5px] border-white/10 p-2 bg-[#0b0b0d] overflow-hidden shadow-2xl">
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#1a1a22] to-black">
                <img
                  src={portfolioData.aboutPortrait}
                  alt={portfolioData.name}
                  className="w-full h-full object-cover object-top scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Frosted Glass Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 relative rounded-[15px] bg-[#2d2d2d99] backdrop-blur-md border border-cyan-400/20 shadow-lg p-6 sm:p-8 overflow-hidden"
          >
            {/* Internal top-right glow */}
            <div
              className="absolute -top-16 -right-16 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(34, 211, 238, 0.18) 0%, transparent 65%)',
                filter: 'blur(30px)',
              }}
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <h2 className="font-sans font-black text-3xl lg:text-4xl tracking-tight">
                  <span className="text-white">{portfolioData.firstName}</span>{' '}
                  <span className="text-[#8e8e8e]">{portfolioData.lastName}</span>
                </h2>

                {/* Circular Social Links */}
                <div className="flex items-center gap-2.5">
                  <a
                    href={portfolioData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  >
                    <LinkedInIcon size={14} />
                  </a>
                  <a
                    href={portfolioData.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="w-8 h-8 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  >
                    <YouTubeIcon size={14} />
                  </a>
                  <a
                    href={portfolioData.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="w-8 h-8 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  >
                    <Video size={14} />
                  </a>
                  <a
                    href={`mailto:${portfolioData.email}`}
                    aria-label="Email"
                    className="w-8 h-8 rounded-full border border-white/15 hover:border-white/40 flex items-center justify-center text-gray-300 hover:text-white transition-all"
                  >
                    <Mail size={14} />
                  </a>
                </div>
              </div>

              {/* Monospace Bio with vertical accent bar */}
              <div className="border-l-2 border-cyan-400/70 pl-4 mb-6">
                <p className="font-mono text-xs lg:text-sm text-[#d4d4d4] font-light leading-relaxed">
                  {portfolioData.aboutBio}
                </p>
              </div>

              {/* 2-Column Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={portfolioData.cvUrl}
                  download
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#e6e6e6] hover:bg-[#c9c9c9] text-black border border-black/65 font-mono text-[11px] lg:text-xs font-medium transition-all hover:-translate-y-0.5"
                >
                  <Download size={14} />
                  <span>Download CV</span>
                </a>
                <a
                  href="#portofolio"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#0b0b0b] hover:bg-[#1b1b1b] text-white border border-white/15 font-mono text-[11px] lg:text-xs font-medium transition-all hover:-translate-y-0.5"
                >
                  <FolderGit2 size={14} />
                  <span>Projects</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Focus & Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full lg:w-[88%] mx-auto grid grid-cols-1 md:grid-cols-[0.85fr_1.1fr_1.1fr] gap-3 items-center pt-4"
        >
          <div className="py-2">
            <p className="font-mono text-xs tracking-widest uppercase eyebrow-glow mb-1">
              FOCUS
            </p>
            <p className="font-sans font-extrabold text-2xl sm:text-3xl text-white">
              {portfolioData.focusTitle}
            </p>
            <p className="font-mono text-xs text-gray-500 mt-1">
              {portfolioData.location}
            </p>
          </div>

          <button
            type="button"
            onClick={() => jumpToPortfolio('projects')}
            className="text-left bg-[#1A1A1A] rounded-2xl p-5 min-h-[110px] border border-transparent hover:border-cyan-400/35 hover:shadow-[0_12px_15px_-12px_rgba(34,211,238,0.35)] transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-sans font-black text-3xl text-white">
                {portfolioData.projects.length}
              </span>
              <ArrowUpRight
                size={18}
                className="text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>
            <p className="font-mono text-xs tracking-widest text-gray-400 uppercase mt-3">
              PORTFOLIO PROJECTS
            </p>
          </button>

          <button
            type="button"
            onClick={() => jumpToPortfolio('certificates')}
            className="text-left bg-[#1A1A1A] rounded-2xl p-5 min-h-[110px] border border-transparent hover:border-cyan-400/35 hover:shadow-[0_12px_15px_-12px_rgba(34,211,238,0.35)] transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div className="flex items-center justify-between w-full">
              <span className="font-sans font-black text-3xl text-white">
                {portfolioData.certificates.length}
              </span>
              <ArrowUpRight
                size={18}
                className="text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
              />
            </div>
            <p className="font-mono text-xs tracking-widest text-gray-400 uppercase mt-3">
              CERTIFICATE (BNSP)
            </p>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
