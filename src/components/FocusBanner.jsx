function FocusBanner() {
  return (
    <section className="bg-[#111111] border-y border-white/10 py-5 overflow-hidden">

      <div className="flex justify-center items-center">

        <div className="flex items-center gap-3 text-lg md:text-xl font-medium">

          <span className="text-red-500 animate-pulse">
            🔥
          </span>

          <p className="text-white">
            NOW CREATING:
          </p>

          <p className="text-gray-400">
            High-impact social media reels in news awareness style
          </p>

        </div>

      </div>

    </section>
  )
}

export default FocusBanner