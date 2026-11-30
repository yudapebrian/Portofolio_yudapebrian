import { Radio, Video, Cpu, Wrench, Code2, Mic, Sparkles } from 'lucide-react';
import { YouTubeIcon } from './BrandIcons';

const marqueeItems = [
  { label: 'OBS Studio', icon: Radio },
  { label: 'YouTube Live', icon: YouTubeIcon },
  { label: 'Short-Form Video', icon: Video },
  { label: 'ESP32 IoT', icon: Cpu },
  { label: 'PC Hardware', icon: Wrench },
  { label: 'Web Dashboard', icon: Code2 },
  { label: 'Audio Routing', icon: Mic },
  { label: 'AI Tools', icon: Sparkles },
];

export default function TechMarquee() {
  return (
    <div
      aria-label="Tools and technologies"
      className="relative w-[90%] lg:w-[75%] mx-auto bg-black py-12 overflow-hidden"
    >
      {/* Left & Right Gradient Edge Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="animate-marquee flex items-center gap-16 sm:gap-20">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3 text-gray-500 hover:text-white transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.4)] cursor-default shrink-0"
            >
              <Icon size={28} strokeWidth={1.6} />
              <span className="font-mono text-sm tracking-wider">{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
