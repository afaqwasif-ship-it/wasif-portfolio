function Contact() {

  return (
    <section
      id="contact"
      className="bg-[#0a0a0a] text-white py-24"
    >

      <div className="max-w-6xl mx-auto px-6">


        <h2 className="text-5xl font-bold">
          LET'S <span className="text-red-500">WORK</span> TOGETHER
        </h2>


        <p className="mt-5 text-gray-400 text-lg max-w-2xl">
          Available for remote freelance projects, contracts and
          collaborations with brands and agencies worldwide.
        </p>



        <div className="grid md:grid-cols-2 gap-10 mt-12">


          {/* Contact Buttons */}

          <div className="space-y-5">


            <a
              href="mailto:afaqwasif@gmail.com"
              className="block bg-[#111] border border-white/10 rounded-2xl p-5 hover:border-red-500/50 transition"
            >
              📧
              <span className="ml-3">
                afaqwasif@gmail.com
              </span>
            </a>


            <a
              href="tel:+923361851355"
              className="block bg-[#111] border border-white/10 rounded-2xl p-5 hover:border-red-500/50 transition"
            >
              📞
              <span className="ml-3">
                +92 336 1851355
              </span>
            </a>


            <a
              href="https://wa.me/923361851355"
              target="_blank"
              className="block bg-green-600/20 border border-green-500/30 rounded-2xl p-5 hover:bg-green-600/30 transition"
            >
              🟢
              <span className="ml-3">
                WhatsApp Available
              </span>
            </a>


          </div>



          {/* Form UI */}

          <div className="bg-[#111] border border-white/10 rounded-3xl p-8">


            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black border border-white/10 rounded-xl p-4 mb-4 outline-none"
            />


            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black border border-white/10 rounded-xl p-4 mb-4 outline-none"
            />


            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full bg-black border border-white/10 rounded-xl p-4 mb-4 outline-none"
            />


            <button className="w-full bg-red-600 hover:bg-red-700 py-4 rounded-xl font-semibold transition">
              Send Message
            </button>


          </div>


        </div>


      </div>

    </section>
  )
}


export default Contact