import React, { useState } from 'react'

export default function Homesearch() {
  const [openType, setOpenType] = useState(false)
  const [type, setType] = useState('Booking Type')

  const [openLocation, setOpenLocation] = useState(false)
  const [location, setLocation] = useState('Location')

  const typeOptions = ['Booking Type', 'Spain', 'Beach', 'Discovery']
  const locationOptions = ['Chennai', 'Karur', 'Erode', 'Salem']

  return (
    <>
      <div className="relative z-40 -mt-10 sm:-mt-16 lg:-mt-20 px-4 sm:px-6">
        <div className="bg-white shadow-xl rounded-2xl sm:rounded-3xl lg:rounded-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-10 py-4 sm:py-6">
          
          <div className="flex flex-col sm:flex-col lg:flex-row lg:items-center gap-4 sm:gap-6 lg:gap-14">

            <div className="relative w-full lg:w-auto">
              <button
                onClick={() => {
                  setOpenLocation(!openLocation)
                  setOpenType(false)
                }}
                className="text-left outline-none w-full"
              >
                <p className="text-gray-400 text-xs sm:text-sm">Location</p>
                <p className="font-semibold text-base sm:text-lg">{location}</p>
              </button>

              {openLocation && (
                <ul className="absolute left-0 top-full mt-2 sm:mt-3 w-full sm:w-52 bg-white rounded-xl shadow-lg overflow-hidden z-50">
                  {locationOptions.map((item) => (
                    <li
                      key={item}
                      onClick={() => {
                        setLocation(item)
                        setOpenLocation(false)
                      }}
                      className={`px-4 sm:px-6 py-3 sm:py-4 text-sm cursor-pointer transition ${
                        location === item
                          ? "bg-[#1BBC9B] text-white"
                          : "hover:bg-[#1BBC9B] hover:text-white"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="relative w-full lg:w-auto">
              <button
                onClick={() => {
                  setOpenType(!openType)
                  setOpenLocation(false)
                }}
                className="text-left outline-none w-full"
              >
                <p className="text-gray-400 text-xs sm:text-sm">Type</p>
                <p className="font-semibold text-base sm:text-lg">{type}</p>
              </button>

              {openType && (
                <ul className="absolute left-0 top-full mt-2 sm:mt-3 w-full sm:w-52 bg-white rounded-xl shadow-lg overflow-hidden z-50">
                  {typeOptions.map((item) => (
                    <li
                      key={item}
                      onClick={() => {
                        setType(item)
                        setOpenType(false)
                      }}
                      className={`px-4 sm:px-6 py-3 sm:py-4 text-sm cursor-pointer transition ${
                        type === item
                          ? "bg-[#1BBC9B] text-white"
                          : "hover:bg-[#1BBC9B] hover:text-white"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button className="lg:ml-auto bg-[#1BBC9B] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:bg-[#159A80] transition w-full lg:w-auto">
              Search
            </button>

          </div>
        </div>
      </div>
    </>
  )
}