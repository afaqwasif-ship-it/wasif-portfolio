function About() {

  const skills = [
    "Social Media Reels",
    "News Awareness Content",
    "Video Editing",
    "Motion Graphics (2D)",
    "Award Case Videos",
    "Sound Design",
    "Color Correction"
  ]

  const tools = [
    "Adobe Premiere Pro",
    "After Effects",
    "Photoshop",
    "Illustrator",
    "DaVinci Resolve"
  ]


  return (
    <section
      id="about"
      className="bg-[#0a0a0a] text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">


        {/* Text */}
        <div>

          <h2 className="text-5xl font-bold">
            ABOUT <span className="text-red-500">ME</span>
          </h2>


          <p className="mt-8 text-gray-400 text-lg leading-relaxed">

            Senior Video Editor & Motion Graphics Designer with
            13+ years of experience, specializing in award-winning
            case videos, brand films, commercials and high-impact
            social media content.

          </p>


          <p className="mt-5 text-gray-400 text-lg leading-relaxed">

            Right now, my focus is creating powerful social media
            reels in news awareness style that drive attention,
            engagement and storytelling impact.

          </p>


          {/* Skills */}

          <h3 className="mt-10 text-xl font-semibold">
            Core Skills
          </h3>

          <div className="flex flex-wrap gap-3 mt-4">

            {skills.map((skill,index)=>(
              <span
                key={index}
                className="px-4 py-2 bg-[#111] border border-white/10 rounded-full text-sm text-gray-300"
              >
                {skill}
              </span>
            ))}

          </div>



          {/* Tools */}

          <h3 className="mt-10 text-xl font-semibold">
            Tools
          </h3>

          <div className="flex flex-wrap gap-3 mt-4">

            {tools.map((tool,index)=>(
              <span
                key={index}
                className="px-4 py-2 border border-red-500/30 rounded-full text-sm text-red-400"
              >
                {tool}
              </span>
            ))}

          </div>


        </div>


        {/* Visual Side */}

<div className="relative h-[500px] rounded-[32px] overflow-hidden border border-white/10 bg-[#111] shadow-[0_40px_100px_rgba(0,0,0,0.45)]">

  <img
    src="/images/about/about-workspace.png"
    alt="Wasif Afaq Workspace"
    className="w-full h-full object-cover transition-all duration-700 hover:scale-[1.03]"
  />

</div>

</div>

</section>
  )
}


export default About