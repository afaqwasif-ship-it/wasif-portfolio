import { Play, ArrowRight } from "lucide-react";

export default function HeroContent({ onOpen }) {
  return (
    <div className="relative z-10 hero-content">

      {/* Badge */}
      <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400">
        🏆 Award-Winning Video Editor • Motion Designer
      </div>

      {/* Heading */}
      <h1 className="hero-title mt-8 text-5xl font-black leading-none tracking-tight md:text-7xl xl:text-8xl">
        Crafting
        <br />
        Visual Stories
        <br />
        <span className="text-red-500">
          That People
        </span>
        <br />
        Remember
      </h1>

      {/* Subtitle */}
      <p className="hero-subtitle mt-8 max-w-lg text-lg leading-8 text-zinc-400">
        Senior Video Editor & Motion Graphics Designer with 13+ years of
        experience creating award-winning case films, commercials,
        broadcast content and high-impact social media reels.
      </p>

      {/* Buttons */}
      <div className="hero-buttons mt-10 flex flex-wrap gap-4">

        <button
          onClick={onOpen}
          className="flex items-center gap-2 rounded-full bg-red-600 px-7 py-4 font-semibold transition duration-300 hover:bg-red-700"
        >
          <Play size={18} />
          Watch Showreel
        </button>

        <a
          href="#contact"
          className="flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold transition duration-300 hover:bg-white hover:text-black"
        >
          Get In Touch
          <ArrowRight size={18} />
        </a>

      </div>

      {/* Stats */}
      <div className="hero-stats mt-16 flex flex-wrap gap-12">

        <div>
          <h3 className="text-3xl font-bold">13+</h3>
          <p className="text-zinc-500">Years Experience</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">200+</h3>
          <p className="text-zinc-500">Projects</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold">MENA</h3>
          <p className="text-zinc-500">Global Clients</p>
        </div>

      </div>

    </div>
  );
}