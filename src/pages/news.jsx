import React from 'react'
import last1 from '../assets/images/last1.jpg'
import last2 from '../assets/images/last2.jpg'
import last3 from '../assets/images/last3.jpg'

const posts = [
  {
    title: "Top coastal routes for summer travelers",
    image: last1,
    description: "A quick list of scenic beach-side travel plans with budget tips.",
  },
  {
    title: "How to pick the right family tour package",
    image: last2,
    description: "Understand duration, destination pace, and comfort before booking.",
  },
  {
    title: "Packing checklist for long weekend escapes",
    image: last3,
    description: "Use this compact checklist to avoid overpacking and travel stress.",
  },
]

export default function News() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      
      <div className="text-center max-w-3xl mx-auto px-2">
        <h2 className="font-['Geologica'] text-2xl sm:text-4xl font-bold">
          Latest Travel News
        </h2>
        <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base">
          Fresh destination ideas, booking guidance, and travel updates from TravHub.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">
        {posts.map((post) => (
          <article key={post.title} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition">
            
            <img src={post.image} alt={post.title} className="h-40 sm:h-52 w-full object-cover" />
            
            <div className="p-4 sm:p-5">
              <h3 className="text-base sm:text-lg font-semibold">
                {post.title}
              </h3>
              <p className="text-gray-600 mt-2 sm:mt-3 text-sm sm:text-base">
                {post.description}
              </p>
            </div>

          </article>
        ))}
      </div>

    </section>
  )
}