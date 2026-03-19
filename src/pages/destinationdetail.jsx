import React from 'react'
import { Search } from 'lucide-react'

import yellow from '../assets/images/destinationyellow.jpg'
import pink from '../assets/images/destinationpink.jpg'
import red from '../assets/images/destinationred.jpg'
import family from '../assets/images/destinationfamily.jpg'
import locations from '../assets/images/location.png'
import languages from '../assets/images/language.png'
import currencyesss from '../assets/images/currency.png'
import distancess from '../assets/images/1280243.png'

export default function Destinationdetail() {
  return (
    <>
      
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 w-full max-w-none px-4 sm:px-10 lg:px-40">

        <div className="grid grid-cols-2 lg:grid-flow-col lg:grid-rows-2 gap-4 sm:gap-5 w-full">
          <img src={yellow} alt="yellow" className="object-cover rounded-2xl w-full" />
          <img src={pink} alt="pink" className="object-cover rounded-2xl w-full" />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 w-full">
          <img src={red} alt="red" className="rounded-2xl w-full object-cover" />
          <img src={family} alt="family" className="rounded-2xl object-cover w-full" />
        </div>

        <div className="grid grid-cols-2 lg:grid-flow-col lg:grid-rows-2 gap-4 sm:gap-5 w-full">
          <img src={yellow} alt="yellow1" className="rounded-2xl w-full" />
          <img src={yellow} alt="yellow2" className="rounded-2xl w-full" />
        </div>
      </div>

      
      <div className="mt-10 sm:mt-12 w-full px-4 sm:px-10 lg:px-40
                      flex flex-col lg:flex-row
                      justify-between gap-8 sm:gap-12">

        <div className="max-w-4xl">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            Katie Stewart Your charity may be net zero
          </h2>

          <p className="mt-4 text-gray-600 text-xs sm:text-base leading-relaxed">
            You’ve switched your charity’s office to renewable energy...
          </p>

          <p className="mt-6 text-gray-600 text-xs sm:text-base leading-relaxed">
            Cras varius. Donec vitae orci sed dolor rutrum auctor...
          </p>
        </div>

        <div className="bg-gray-50 rounded-xl shadow-sm
                        w-full max-w-md px-4 sm:px-6 py-4 sm:py-6 h-fit">

          <div className="flex items-center gap-3 mb-5">
            <span className="block w-1 h-6 bg-emerald-500 rounded-full"></span>
            <div className="font-['Geologica']
                            text-sm sm:text-[16px] lg:text-[18px]
                            font-semibold leading-tight">
              Find Your Destination
            </div>
          </div>

          <div className="flex items-center border rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search key word"
              className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm outline-none"
            />
            <button className="bg-emerald-500 px-4 sm:px-6 py-2 sm:py-3 text-white hover:bg-emerald-600 transition">
              <Search size={18} />
            </button>
          </div>

        </div>
      </div>

      
      <div className="bg-gray-50 rounded-xl border shadow-sm
                      w-full max-w-[890px]
                      px-4 sm:px-10 py-6 sm:py-10 h-fit
                      mx-auto lg:ml-40 mt-8">

        <div className='flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-10 lg:gap-30 font-["Roboto"]'>

          <div>
            <div className='flex items-center justify-center rounded-full w-10 h-10 bg-emerald-200'>
              <div className='w-6 h-6 bg-emerald-500' style={{
                WebkitMask: `url(${locations}) no-repeat center`,
                mask: `url(${locations}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base">Address</p>
            <p className="text-xs sm:text-base">4140 Parker Rd. Allentown,<br/>New Mexico 31134</p>
          </div>

          <div>
            <div className='flex items-center justify-center rounded-full w-10 h-10 bg-emerald-100'>
              <div className='w-6 h-6 bg-emerald-500' style={{
                WebkitMask: `url(${languages}) no-repeat center`,
                mask: `url(${languages}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base">Languages</p>
            <p className="text-xs sm:text-base">English, Bangla</p>
          </div>

          <div>
            <div className='flex items-center justify-center rounded-full w-10 h-10 bg-emerald-200'>
              <div className='w-6 h-6 bg-emerald-500' style={{
                WebkitMask: `url(${currencyesss}) no-repeat center`,
                mask: `url(${currencyesss}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base">Currency Used</p>
            <p className="text-xs sm:text-base">USD</p>
          </div>

          <div>
            <div className='flex items-center justify-center rounded-full w-10 h-10 bg-emerald-200'>
              <div className='w-6 h-6 bg-emerald-500' style={{
                WebkitMask: `url(${distancess}) no-repeat center`,
                mask: `url(${distancess}) no-repeat center`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
              }}></div>
            </div>
            <p className="text-sm sm:text-base">Distance</p>
            <p className="text-xs sm:text-base">1500 KM</p>
          </div>

        </div>
      </div>

    </>
  )
}