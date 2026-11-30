import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  X,
  FileText,
  Download,
  Radio,
  Video,
  Cpu,
  Wrench,
  Code2,
  Mic,
  Sparkles,
  Film,
  Maximize2,
} from 'lucide-react';
import { YouTubeIcon } from './BrandIcons';
import { portfolioData, type ProjectItem, type CertificateItem } from '../data/portfolio';

type TabKey = 'projects' | 'certificates' | 'tech';

interface PortfolioProps {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
}

const techIconMap: Record<string, typeof Cpu> = {
  obs: Radio,
  youtube: YouTubeIcon as unknown as typeof Cpu,
  video: Video,
  tiktok: Film,
  cpu: Cpu,
  wrench: Wrench,
  code: Code2,
  mic: Mic,
  sparkles: Sparkles,
};

export default function Portfolio({ activeTab, setActiveTab }: PortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'projects', label: 'Projects' },
    { key: 'certificates', label: 'Certificates' },
    { key: 'tech', label: 'Tech Stack' },
  ];

  return (
    <section
      id="portofolio"
      className="relative w-full min-h-screen bg-black py-24 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-sans font-black text-4xl md:text-6xl text-white tracking-tight mb-3">
            Portofolio Showcase
          </h2>
          <p className="font-mono text-xs sm:text-sm eyebrow-glow">
            Explore my projects, certifications, and tech stack.
          </p>
        </motion.div>

        {/* Segmented Pill Tab Switcher */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex bg-[#292929]/60 backdrop-blur-md rounded-full border border-white/10 p-1.5 gap-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`relative px-5 sm:px-7 py-2 rounded-full font-mono text-xs sm:text-sm transition-colors cursor-pointer ${
                    isActive ? 'text-black font-medium' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-pill"
                      className="absolute inset-0 bg-[#c4c4c4] rounded-full"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
            >
              {portfolioData.projects.map((project) => {
                const cover = project.images[0]?.src;
                const coverVideo = project.videos?.[0]?.src;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left rounded-2xl border border-white/10 bg-[#2d2d2d99] backdrop-blur-md overflow-hidden hover:border-cyan-400/40 hover:shadow-[0_18px_30px_-12px_rgba(34,211,238,0.3)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col"
                  >
                    {/* Cover */}
                    <div className="relative h-52 w-full bg-[#141418] overflow-hidden border-b border-white/10">
                      {cover ? (
                        <img
                          src={cover}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : coverVideo ? (
                        <video
                          src={coverVideo}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500 bg-gradient-to-br from-[#16161d] to-[#0b0b0e]">
                          <Film size={36} className="text-cyan-400/70" />
                          <span className="font-mono text-xs text-gray-400">
                            TikTok @aduyy_03
                          </span>
                        </div>
                      )}
                      <span className="absolute top-3 left-3 font-mono text-[11px] px-3 py-1 rounded-full bg-black/75 backdrop-blur-sm text-cyan-400 border border-cyan-400/30">
                        {project.label}
                      </span>
                    </div>

                    {/* Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[11px] text-gray-400 mb-1">
                          {project.category} • {project.period}
                        </p>
                        <h3 className="font-sans font-bold text-xl text-white mb-2 group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-gray-300 leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/10">
                        {project.tools.slice(0, 4).map((tool) => (
                          <span
                            key={tool}
                            className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-black/40 border border-white/10 text-gray-300"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'certificates' && (
            <motion.div
              key="certificates"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto"
            >
              {portfolioData.certificates.map((cert) => (
                <div
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedCert(cert)}
                  className="rounded-2xl bg-[#1c1c1c] border border-white/15 overflow-hidden hover:border-cyan-400/40 hover:shadow-[0_18px_30px_-12px_rgba(34,211,238,0.3)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-[#141418] via-[#1b1b22] to-[#0e0e12] relative overflow-hidden p-6 flex flex-col justify-between border-b border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/25">
                        PDF • {cert.year}
                      </span>
                      <FileText size={20} className="text-cyan-400/80" />
                    </div>
                    <div className="my-auto py-3">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-gray-500 mb-1">
                        Official Certificate
                      </p>
                      <p className="font-sans font-bold text-lg sm:text-xl text-white leading-snug">
                        {cert.title}
                      </p>
                      <p className="font-mono text-xs text-gray-400 mt-1.5">
                        {cert.issuer}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-mono text-cyan-400 pt-2 border-t border-white/10">
                      <span>Preview &amp; Unduh Dokumen</span>
                      <Maximize2 size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3 border-t border-white/10">
                    <div>
                      <h3 className="font-sans font-bold text-base text-white">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs text-gray-400 mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                    <FileText size={20} className="text-cyan-400 shrink-0" />
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'tech' && (
            <motion.div
              key="tech"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 max-w-4xl mx-auto justify-items-center"
            >
              {portfolioData.techStack.map((tech) => {
                const Icon = techIconMap[tech.iconKey] || Cpu;
                return (
                  <div
                    key={tech.name}
                    className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-[#1c1c1c] border border-white/15 shadow-lg hover:border-cyan-400/40 hover:shadow-[0_18px_30px_-12px_rgba(34,211,238,0.35)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-3 p-4 text-center"
                  >
                    <Icon size={38} style={{ color: tech.color }} strokeWidth={1.7} />
                    <div>
                      <p className="font-mono text-xs text-white font-medium">
                        {tech.name}
                      </p>
                      <p className="font-mono text-[10px] text-gray-500 mt-0.5">
                        {tech.category}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Light-Themed Project Detail Modal (matching reference) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-black rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header Image */}
              <div className="relative h-56 sm:h-64 bg-[#E3E3E3] overflow-hidden">
                {selectedProject.images[0] ? (
                  <img
                    src={selectedProject.images[0].src}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={() => setLightboxImg(selectedProject.images[0].src)}
                  />
                ) : selectedProject.videos?.[0] ? (
                  <video
                    src={selectedProject.videos[0].src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-gray-600 gap-2">
                    <Film size={44} />
                    <span className="font-mono text-xs">TikTok @aduyy_03</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                {selectedProject.links.length > 0 && (
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    {selectedProject.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-black text-white font-mono text-xs flex items-center gap-1.5 hover:bg-zinc-800 transition-colors"
                      >
                        <span>{link.label}</span>
                        <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-700 font-semibold">
                    {selectedProject.category} • {selectedProject.period}
                  </span>
                  <h3 className="font-sans font-black text-2xl sm:text-3xl text-black mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="font-mono text-xs text-gray-600 mt-1">
                    Peran: {selectedProject.role}
                  </p>
                </div>

                <p className="font-mono text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {selectedProject.summary}
                </p>

                {selectedProject.highlights.length > 0 && (
                  <ul className="space-y-1.5">
                    {selectedProject.highlights.map((h, i) => (
                      <li key={i} className="font-mono text-xs text-gray-700 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tools Pills */}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-800 border border-gray-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Video Gallery */}
                {selectedProject.videos && selectedProject.videos.length > 0 && (
                  <div className="pt-2 border-t border-gray-200">
                    <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-3">
                      Video Dokumentasi & Hasil Editing ({selectedProject.videos.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProject.videos.map((vid, i) => (
                        <div
                          key={i}
                          className="rounded-xl overflow-hidden bg-black border border-gray-200 flex flex-col"
                        >
                          <video
                            src={vid.src}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full aspect-video object-contain bg-black"
                          />
                          <p className="px-3 py-2 bg-gray-50 font-mono text-[11px] text-gray-700 border-t border-gray-200">
                            {vid.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional Screenshots Gallery */}
                {selectedProject.images.length > 1 && (
                  <div className="pt-2 border-t border-gray-200">
                    <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mb-3">
                      Dokumentasi & Screenshot (klik untuk perbesar)
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {selectedProject.images.map((img, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setLightboxImg(img.src)}
                          className="rounded-lg overflow-hidden aspect-video bg-gray-100 border border-gray-200 hover:border-cyan-500 transition-colors cursor-pointer group relative"
                        >
                          <img
                            src={img.src}
                            alt={img.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-black rounded-2xl shadow-2xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-sans font-bold text-lg text-black">
                    {selectedCert.title}
                  </h3>
                  <p className="font-mono text-xs text-gray-500">
                    {selectedCert.issuer}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.file}
                    download
                    className="px-3 py-1.5 rounded-lg bg-black text-white font-mono text-xs flex items-center gap-1.5 hover:bg-zinc-800"
                  >
                    <Download size={14} />
                    Unduh PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate"
                    className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              <iframe
                src={selectedCert.file}
                title={selectedCert.title}
                className="w-full flex-1 border-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 text-white/75 hover:text-white p-2 cursor-pointer"
            >
              <X size={28} />
            </button>
            <img
              src={lightboxImg}
              alt="Screenshot preview"
              className="max-w-full max-h-[88vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
