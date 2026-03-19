import React from 'react'
import plane from '../assets/images/plane.png'
import Homesearch from './homesearch'
import Destination from './destination'
import About from './about'

export default function Home() {
  return (
    <>
      <section className="relative w-full overflow-hidden py-20 sm:py-36 lg:py-48">
        <img
          src={plane}
          alt="plane"
          className="absolute left-2 sm:left-10 top-16 sm:top-24 w-[120px] sm:w-[260px] lg:w-[300px] animate-move-x"
        />

        <div className="relative z-10 text-center px-4 sm:px-6">
          <h5 className="font-['Caveat'] text-2xl sm:text-5xl text-[#1bbc9b] font-semibold mb-3 sm:mb-4">
            Welcome to Travlhub
          </h5>

          <h1 className="font-['Geologica'] text-3xl sm:text-6xl lg:text-8xl font-bold leading-[1.2] sm:leading-[1.1]">
            Adventure &
            <br />
            Experience The Travel
          </h1>

          <h6 className="font-['Roboto'] text-gray-600 text-sm sm:text-xl mt-3 sm:mt-4 max-w-xl sm:max-w-2xl mx-auto leading-relaxed">
            The leap into electronic typesetting, remaining essentially
            <br className="hidden sm:block" />
            unchanged. It was popularised, trust with our company
          </h6>
        </div>
      </section>

      <Homesearch />
      <Destination />
      <About/>
      
    </>
  )
}