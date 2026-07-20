function Experience() {

  const experiences = [
    {
      role: "Freelance Senior Video Editor & Animator",
      company: "Remote / MENA",
      year: "2018 - Present",
      points: [
        "Edited 200+ award case videos including Gold & Silver winners at Effie MENA and Dubai Lynx",
        "Specialized in case storytelling, data visualization and result-driven edits",
        "Delivered projects on time under extreme deadlines"
      ]
    },

    {
      role: "Senior Video Editor & Animator",
      company: "Broadcast & Events",
      year: "2021 - 2023",
      points: [
        "Led post-production for large-scale broadcast events and award shows",
        "Managed fast revisions, multi-format deliveries and live-event workflows"
      ]
    },

    {
      role: "Senior Video Editor & Animator",
      company: "Advertising Agency",
      year: "2016 - 2018",
      points: [
        "Edited commercials, digital campaigns and motion graphics for brands"
      ]
    },

    {
      role: "Video Editor",
      company: "TV & Drama Production",
      year: "2011 - 2014",
      points: [
        "Edited TV dramas and telefilms following broadcast standards"
      ]
    }
  ]


  return (
    <section
      id="experience"
      className="bg-black text-white py-24"
    >

      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-5xl font-bold">
          EXPERIENCE <span className="text-red-500">JOURNEY</span>
        </h2>


        <div className="mt-16 border-l border-red-500/40 space-y-12">


          {experiences.map((item,index)=>(

            <div
              key={index}
              className="relative pl-10"
            >

              {/* Dot */}

              <div className="absolute -left-[9px] top-2 w-5 h-5 rounded-full bg-red-600 border-4 border-black">
              </div>


              <div className="bg-[#111] border border-white/10 rounded-2xl p-7">

                <div className="flex flex-col md:flex-row md:justify-between gap-3">

                  <h3 className="text-2xl font-bold">
                    {item.role}
                  </h3>


                  <span className="text-red-400">
                    {item.year}
                  </span>

                </div>


                <p className="text-gray-400 mt-2">
                  {item.company}
                </p>


                <ul className="mt-5 space-y-3 text-gray-300">

                  {item.points.map((point,i)=>(

                    <li key={i}>
                      • {point}
                    </li>

                  ))}

                </ul>


              </div>

            </div>

          ))}


        </div>


      </div>

    </section>
  )
}


export default Experience