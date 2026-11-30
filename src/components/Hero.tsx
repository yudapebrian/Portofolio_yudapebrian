import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    const current = portfolioData.typingRoles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (charIndex < current.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setDeleting(true), 1600);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((c) => c - 1);
          } else {
            setDeleting(false);
            setRoleIndex((r) => (r + 1) % portfolioData.typingRoles.length);
          }
        }
      },
      deleting ? 35 : 65,
    );
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 14, rotateY: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="home"
      className="relative min-h-dvh w-full bg-black overflow-hidden flex items-center justify-center px-6 sm:px-10 lg:px-20 py-20 lg:py-0"
    >
      {/* Masked 50px Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern mask-radial-fade pointer-events-none" />

      {/* Layered Cyan Radial Spotlights */}
      <div
        className="absolute top-1/2 left-[28%] -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.14) 0%, transparent 65%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute top-[45%] left-[22%] -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(224, 247, 250, 0.16) 0%, transparent 65%)",
          filter: "blur(35px)",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-10">
        {/* Mobile Profile Badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex md:hidden justify-center mt-2"
        >
          <div className="w-40 rounded-2xl bg-[#161616] border border-white/15 p-2.5 shadow-2xl">
            <div className="aspect-[4/5] rounded-xl overflow-hidden bg-black/80">
              <img
                src={portfolioData.profileImage}
                alt="Profile badge Yuda Pebrian"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="mt-2 flex items-center justify-between px-1">
              <span className="font-mono text-[10px] text-white font-semibold">
                Yuda.dev
              </span>
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
            </div>
          </div>
        </motion.div>

        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="md:col-span-6 flex flex-col items-start"
        >
          {/* Tilted glass eyebrow pill */}
          <div className="inline-block -rotate-3 -translate-x-1 mb-5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-lg px-4 py-1">
            <span className="font-mono text-xs tracking-widest uppercase text-gray-200">
              HELLO,
            </span>
          </div>

          {/* Stacked Ultra-bold Display Title */}
          <h1 className="font-sans font-black text-5xl sm:text-6xl lg:text-[4.2rem] leading-[0.98] tracking-tight mb-4">
            <span className="block text-white">{portfolioData.firstName}</span>
            <span className="block text-[#8e8e8e]">
              {portfolioData.lastName}
            </span>
          </h1>

          {/* Typewriter line */}
          <div className="font-mono text-sm md:text-base text-[#888888] mb-5 h-6 flex items-center">
            <span>
              {portfolioData.typingRoles[roleIndex].slice(0, charIndex)}
            </span>
            <span className="inline-block w-[8px] text-cyan-400 animate-pulse ml-0.5">
              _
            </span>
          </div>

          {/* Monospace Summary */}
          <p className="font-mono text-xs sm:text-sm text-[#b4b4b4] max-w-md leading-relaxed mb-6">
            {portfolioData.heroSummary}
          </p>

          {/* Skill Pills */}
          <div className="flex flex-wrap gap-2 mb-7">
            {portfolioData.heroSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full border border-[#383838] bg-[#232323]/70 text-[#9ca3af] text-xs font-mono"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Subtle CTA */}
          <a
            href="#portofolio"
            className="font-mono text-xs text-[#6b7280] hover:text-cyan-400 transition-colors inline-flex items-center gap-2"
          >
            <span>↓</span>
            <span>Explore my work</span>
          </a>
        </motion.div>

        {/* Right Column: Interactive Hanging Lanyard Badge (Desktop) */}
        <div className="hidden md:flex md:col-span-6 justify-center items-start relative min-h-[480px]">
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 16,
              delay: 0.15,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 900 }}
            className="relative flex flex-col items-center cursor-grab active:cursor-grabbing"
          >
            {/* Lanyard Strap */}
            <div className="w-8 h-28 bg-gradient-to-b from-[#111] via-[#1c1c1c] to-[#262626] border-x border-white/10 flex items-end justify-center pb-2 -mt-20">
              <div className="w-4 h-3 rounded-sm border border-white/25 bg-[#121212]" />
            </div>

            {/* Metal Clip */}
            <div className="w-6 h-4 rounded-t-md bg-gradient-to-b from-zinc-400 to-zinc-600 border border-white/20 -mb-1 z-10" />

            {/* ID Badge Card */}
            <motion.div
              animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="w-64 rounded-2xl bg-[#141414] border border-white/15 p-3.5 shadow-[0_25px_60px_-15px_rgba(34,211,238,0.22)] relative overflow-hidden"
            >
              {/* Subtle top sheen */}
              <div
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(34, 211, 238, 0.22) 0%, transparent 70%)",
                }}
              />

              {/* Slot hole */}
              <div className="w-10 h-1.5 rounded-full bg-black border border-white/15 mx-auto mb-3" />

              {/* Portrait */}
              <div className="aspect-[4/4.6] rounded-xl overflow-hidden bg-gradient-to-b from-[#1f1f24] to-[#0a0a0c] border border-white/10">
                <img
                  src={portfolioData.profileImage}
                  alt={`ID Badge ${portfolioData.name}`}
                  className="w-full h-full object-cover object-top"
                  fetchPriority="high"
                />
              </div>

              {/* Card Footer */}
              <div className="mt-3.5 flex items-center justify-between px-1">
                <div>
                  <p className="font-sans font-bold text-sm text-white leading-tight">
                    {portfolioData.name}
                  </p>
                  <p className="font-mono text-[10px] text-cyan-400 mt-0.5">
                    Broadcast & IT
                  </p>
                </div>
                <span className="font-mono text-[10px] text-gray-400 border border-white/10 bg-white/5 px-2 py-0.5 rounded">
                  S.Kom.
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <a
        href="#about"
        className="hidden md:flex flex-col items-center gap-1 absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono tracking-[0.25em] text-gray-500 hover:text-cyan-400 transition-colors"
      >
        <span>SCROLL</span>
        <span>↓</span>
      </a>
    </section>
  );
}
