function Hero() {
  return (
    <section
  id="home"
  className="relative min-h-screen bg-black text-white flex items-center overflow-hidden"
>

      {/* Background Glow */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-red-600/20 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 pt-20 relative z-10">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-sm mb-8">
          🔥 Currently creating news awareness reels
        </div>


        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold leading-tight max-w-5xl">
          CRAFTING VISUAL STORIES
          <span className="text-red-500">
            {" "}THAT HIT DIFFERENT
          </span>
        </h1>


        {/* Subtitle */}
        <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl">
          Senior Video Editor & Motion Graphics Designer —
          From Award-Winning Case Films to Scroll-Stopping Social Media Reels.
        </p>


        {/* Buttons */}
        <div className="mt-10 flex flex-wrap gap-5">

          <button className="px-8 py-4 bg-red-600 hover:bg-red-700 transition rounded-full font-semibold">
            View My Work
          </button>


          <button className="px-8 py-4 border border-white/20 hover:bg-white hover:text-black transition rounded-full font-semibold">
            Get In Touch
          </button>

        </div>


        {/* Experience */}
        <div className="mt-16 text-gray-400">
          <span className="text-white font-bold text-3xl">
            13+
          </span>
          <br />
          Years Experience
        </div>


      </div>

    </section>
  )
}

export default Hero