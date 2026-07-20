function Footer() {

  return (
    <footer className="bg-black text-white border-t border-white/10 py-10">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">


        <div>

          <h3 className="text-xl font-bold">
            WASIF <span className="text-red-500">AFAQ</span>
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Senior Video Editor & Motion Graphics Designer
          </p>

        </div>



        <div className="flex gap-6 text-gray-400 text-sm">

          <a href="#" className="hover:text-white transition">
            LinkedIn
          </a>

          <a href="#" className="hover:text-white transition">
            Behance
          </a>

          <a href="#" className="hover:text-white transition">
            Instagram
          </a>

        </div>


      </div>


      <div className="text-center text-gray-600 text-sm mt-8">

        © 2025 Wasif Afaq. All Rights Reserved.

      </div>


    </footer>
  )
}

export default Footer