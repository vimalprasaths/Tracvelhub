import React from 'react'

const highlights = [
  {
    title: "Travel Guide",
    text: "Detailed guidance for planning destinations, stays, and local experiences.",
  },
  {
    title: "Custom Packages",
    text: "Flexible itineraries for solo, family, and group travel with better control.",
  },
  {
    title: "24/7 Support",
    text: "Quick travel assistance from booking time through your return journey.",
  },
]

export default function Pages() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="font-['Geologica'] text-3xl sm:text-4xl font-bold">
          More Travel Services
        </h2>
        <p className="text-gray-600 mt-4">
          Explore flexible options designed to make every journey easy, clear, and
          memorable.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {highlights.map((item) => (
          <article key={item.title} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-gray-600 mt-3 leading-7">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
