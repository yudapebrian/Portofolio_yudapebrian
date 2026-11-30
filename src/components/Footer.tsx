import { portfolioData } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-black py-6 px-4 pb-24 lg:pb-6">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-mono text-xs text-gray-500">
          © {new Date().getFullYear()} {portfolioData.name} • {portfolioData.location}
        </p>
      </div>
    </footer>
  );
}
