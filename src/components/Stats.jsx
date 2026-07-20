function Stats() {
  const stats = [
    {
      number: "13+",
      label: "Years Experience"
    },
    {
      number: "200+",
      label: "Projects Delivered"
    },
    {
      number: "100%",
      label: "On-Time Delivery"
    },
    {
      number: "🏆",
      label: "Multiple Award Wins"
    }
  ]

  return (
    <section className="bg-black text-white py-16">

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">

        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-[#111111] border border-white/10 rounded-2xl p-8 text-center hover:border-red-500/50 transition"
          >

            <h3 className="text-4xl font-bold text-red-500">
              {item.number}
            </h3>

            <p className="mt-3 text-gray-400">
              {item.label}
            </p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Stats