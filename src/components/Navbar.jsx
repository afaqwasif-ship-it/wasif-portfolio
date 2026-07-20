function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <div className="text-xl font-bold tracking-wider text-white">
          WASIF <span className="text-red-500">AFAQ</span>
        </div>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#home" className="hover:text-white transition">
            Home
          </a>

          <a href="#work" className="hover:text-white transition">
            Work
          </a>

          <a href="#about" className="hover:text-white transition">
            About
          </a>

          <a href="#experience" className="hover:text-white transition">
            Experience
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar