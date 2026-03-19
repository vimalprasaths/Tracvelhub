import React from 'react'
import { Search } from 'lucide-react'
import { useParams } from 'react-router-dom'

import yellow from '../assets/images/destinationyellow.jpg'
import pink from '../assets/images/destinationpink.jpg'
import red from '../assets/images/destinationred.jpg'
import family from '../assets/images/destinationfamily.jpg'
import locations from '../assets/images/location.png'
import languages from '../assets/images/language.png'
import currencyesss from '../assets/images/currency.png'
import distancess from '../assets/images/1280243.png'

const cityData = {
  "New York": {
    title: "New York City - The City That Never Sleeps",
    description1: "New York City is the most populous city in the United States. With its iconic skyline, world-class museums, and vibrant culture, NYC offers an unforgettable experience for every traveler.",
    description2: "From the bright lights of Times Square to the peaceful paths of Central Park, New York City has something for everyone. Explore its iconic landmarks and rich cultural scene.",
    address: "Manhattan, New York, NY 10001, USA",
    language: "English",
    currency: "USD",
    distance: "0 KM (Origin)",
  },
  "London": {
    title: "London - The Heart of Great Britain",
    description1: "London is the capital city of England and the United Kingdom. A global city with a rich history, it is home to the British Museum, Buckingham Palace, and the iconic Tower Bridge.",
    description2: "From the historic streets of Westminster to the buzzing markets of Camden, London blends tradition with modernity in a way no other city can.",
    address: "City of London, London EC1A, UK",
    language: "English",
    currency: "GBP (£)",
    distance: "5,570 KM",
  },
  "San Francisco": {
    title: "San Francisco - The City by the Bay",
    description1: "San Francisco is one of the most beautiful cities in the United States, known for the Golden Gate Bridge, cable cars, and its vibrant neighborhoods full of culture and history.",
    description2: "Whether you're exploring Fisherman's Wharf, riding a cable car through hilly streets, or taking in the views from Twin Peaks, San Francisco never disappoints.",
    address: "San Francisco, CA 94102, USA",
    language: "English, Spanish",
    currency: "USD",
    distance: "2,900 KM",
  },
  "Paris": {
    title: "Paris - The City of Light",
    description1: "Paris, the capital of France, is one of the world's most visited cities. Famous for the Eiffel Tower, the Louvre, and its world-class cuisine, Paris is a dream destination.",
    description2: "Stroll along the Champs-Élysées, visit the magnificent Notre-Dame Cathedral, or enjoy a Seine river cruise. Paris is a city that never stops enchanting its visitors.",
    address: "Paris, Île-de-France 75001, France",
    language: "French",
    currency: "EUR (€)",
    distance: "7,200 KM",
  },
}

export default function Destinationdetail() {
  const { city } = useParams()

  const data = cityData[city] || {
    title: `Welcome to ${city}`,
    description1: "Explore this amazing destination and discover its unique culture and attractions.",
    description2: "More information coming soon.",
    address: "N/A",
    language: "N/A",
    currency: "N/A",
    distance: "N/A",
  }

  return (
    <>
      {/* Image Grid */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 w-full px-4 sm:px-10 lg:px-40 mt-10">

        {/* Column 1 */}
        <div className="flex flex-col gap-4 w-full">
          <img src={yellow} alt="yellow" className="object-cover rounded-2xl w-full h-48 sm:h-64" />
          <img src={pink} alt="pink" className="object-cover rounded-2xl w-full h-48 sm:h-64" />
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4 w-full">
          <img src={red} alt="red" className="rounded-2xl w-full object-cover h-48 sm:h-64" />
          <img src={family} alt="family" className="rounded-2xl object-cover w-full h-48 sm:h-64" />
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-4 w-full">
          <img src={yellow} alt="yellow1" className="rounded-2xl w-full object-cover h-48 sm:h-64" />
          <img src={yellow} alt="yellow2" className="rounded-2xl w-full object-cover h-48 sm:h-64" />
        </div>

      </div>

      {/* Title + Search */}
      <div className="mt-10 sm:mt-12 w-full px-4 sm:px-10 lg:px-40
                      flex flex-col lg:flex-row
                      justify-between gap-8 sm:gap-12">

        <div className="max-w-2xl">

          {/* City Badge */}
          <span className="inline-block mb-3 px-4 py-1 bg-emerald-100 text-emerald-600 text-sm font-semibold rounded-full">
            {city}
          </span>

          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            {data.title}
          </h2>

          <p className="mt-4 text-gray-600 text-xs sm:text-base leading-relaxed">
            {data.description1}
          </p>

          <p className="mt-6 text-gray-600 text-xs sm:text-base leading-relaxed">
            {data.description2}
          </p>

        </div>

        {/* Search Box */}
        <div className="bg-gray-50 rounded-xl shadow-sm w-full max-w-sm px-4 sm:px-6 py-4 sm:py-6 h-fit">

          <div className="flex items-center gap-3 mb-5">
            <span className="block w-1 h-6 bg-emerald-500 rounded-full"></span>
            <p className="font-['Geologica'] text-sm sm:text-[18px] font-semibold">
              Find Your Destination
            </p>
          </div>

          <div className="flex items-center border rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search key word"
              className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm outline-none bg-white"
            />
            <button className="bg-emerald-500 px-4 sm:px-6 py-2 sm:py-3 text-white hover:bg-emerald-600 transition">
              <Search size={18} />
            </button>
          </div>

        </div>
      </div>

      {/* Info Bar */}
      <div className="bg-gray-50 rounded-xl border shadow-sm
                      w-full max-w-[890px]
                      px-4 sm:px-10 py-6 sm:py-10
                      mx-4 lg:mx-40 mt-8 mb-16">

        <div className="flex flex-col sm:flex-row flex-wrap gap-8 font-['Roboto']">

          {/* Address */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center rounded-full w-10 h-10 bg-emerald-200">
              <div className="w-6 h-6 bg-emerald-500" style={{
                WebkitMask: `url(${locations}) no-repeat center`,
                mask: `url(${locations}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base font-semibold text-gray-700">Address</p>
            <p className="text-xs sm:text-sm text-gray-500">{data.address}</p>
          </div>

          {/* Languages */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center rounded-full w-10 h-10 bg-emerald-100">
              <div className="w-6 h-6 bg-emerald-500" style={{
                WebkitMask: `url(${languages}) no-repeat center`,
                mask: `url(${languages}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base font-semibold text-gray-700">Languages</p>
            <p className="text-xs sm:text-sm text-gray-500">{data.language}</p>
          </div>

          {/* Currency */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center rounded-full w-10 h-10 bg-emerald-200">
              <div className="w-6 h-6 bg-emerald-500" style={{
                WebkitMask: `url(${currencyesss}) no-repeat center`,
                mask: `url(${currencyesss}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base font-semibold text-gray-700">Currency Used</p>
            <p className="text-xs sm:text-sm text-gray-500">{data.currency}</p>
          </div>

          {/* Distance */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center rounded-full w-10 h-10 bg-emerald-200">
              <div className="w-6 h-6 bg-emerald-500" style={{
                WebkitMask: `url(${distancess}) no-repeat center`,
                mask: `url(${distancess}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base font-semibold text-gray-700">Distance</p>
            <p className="text-xs sm:text-sm text-gray-500">{data.distance}</p>
          </div>

        </div>
      </div>
    </>
  )
}