import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Radio, Cpu, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const journeyIcons = [Briefcase, GraduationCap, Cpu, Sparkles, Radio];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full bg-black py-24 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-mono text-xs tracking-widest uppercase eyebrow-glow mb-2">
            JOURNEY
          </p>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-white">
            Experience & Education
          </h2>
        </motion.div>

        {/* Card Stack */}
        <div className="space-y-6">
          {portfolioData.journey.map((item, idx) => {
            const Icon = journeyIcons[idx % journeyIcons.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-[#1A1A1A] rounded-2xl p-5 sm:p-8 border border-cyan-400/20 hover:border-cyan-400/40 transition-all shadow-xl"
              >
                {/* Top row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center shrink-0">
                      <Icon className="text-cyan-400" size={22} />
                    </div>
                    <div>
                      <h3 className="font-sans font-bold text-lg sm:text-xl text-white">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs sm:text-sm text-cyan-400 mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="sm:text-right font-mono text-xs sm:text-sm text-gray-400 pl-16 sm:pl-0">
                    <p className="text-gray-300">{item.period}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{item.location}</p>
                  </div>
                </div>

                {/* 2-column bullet grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 pb-5 border-b border-white/10">
                  {item.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                      <p className="font-mono text-xs text-gray-300 leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
