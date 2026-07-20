function Awards() {

  const awards = [
    "Effie MENA Gold & Silver",
    "Dubai Lynx Winner",
    "Cannes Lions Contributor"
  ]


  return (
    <section className="bg-black text-white py-10">

      <div className="max-w-5xl mx-auto px-6">

        <div className="flex flex-wrap justify-center gap-4">

          {awards.map((award,index)=>(

            <div
              key={index}
              className="px-5 py-3 rounded-full border border-white/10 bg-[#111] text-gray-300 text-sm hover:border-red-500/40 transition"
            >

              🏆 {award}

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Awards