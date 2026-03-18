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
      
      <div className="flex flex-col lg:flex-row gap-5 w-full max-w-none px-10 sm:px-20 lg:px-40">

        
        <div className="grid grid-flow-col grid-rows-2 gap-5">
          <img src={yellow} alt="yellow" className="object-cover rounded-2xl" />
          <img src={pink} alt="pink" className="object-cover rounded-2xl" />
        </div>

        
        <div className="flex gap-5">
          <img src={red} alt="red" className="rounded-2xl" />
          <img src={family} alt="family" className="rounded-2xl object-cover" />
        </div>

        
        <div className="grid grid-flow-col grid-rows-2 gap-5">
          <img src={yellow} alt="yellow1" className="rounded-2xl" />
          <img src={yellow} alt="yellow2" className="rounded-2xl" />
        </div>
      </div>

      
      <div className="mt-12 w-full px-10 sm:px-20 lg:px-40
                      flex flex-col lg:flex-row
                      justify-between gap-12">

        
        <div className="max-w-4xl">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            Katie Stewart Your charity may be net zero
          </h2>

          <p className="mt-4 text-gray-600 text-sm sm:text-base leading-relaxed">
            You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk, and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero, right? But operational emissions are just one part of the net-zero picture: your money, too, has a carbon cost attached.
          </p>

          <p className="mt-6 text-gray-600 text-sm sm:text-base leading-relaxed">
            Cras varius. Donec vitae orci sed dolor rutrum auctor. Fusce egestas elit eget lorem. Suspendisse nisl elit, rhoncus eget elementum acondimentum eget, diam. Nam at tortor in tellus interdum sagitliquam lobortis. Donec orci lectus, aliquam ut, faucibus non, euismod id, nulla. Curabitur blandit mollis lacus. Nam adipiscing. Vestibulum eu odio. Vivamus laoreet.mavailable market standard dummy text available market industry Lorem Ipsum simply dummy text of free available market.There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration
          </p>
        </div>

        
        <div className="bg-gray-50 rounded-xl  shadow-sm
                        w-full max-w-md px-6 py-6 h-fit">

          
          <div className="flex items-center gap-3 mb-5">
            <span className="block w-1 h-6 bg-emerald-500 rounded-full"></span>
            <div className="font-['Geologica']
                            text-[14px] sm:text-[16px] lg:text-[18px]
                            font-semibold leading-tight">
              Find Your Destination
            </div>
          </div>

          
          <div className="flex items-center border rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search key word"
              className="flex-1 px-4 py-3 text-sm outline-none"
            />
            <button className="bg-emerald-500 px-6 py-3 text-white hover:bg-emerald-600 transition">
              <Search size={20} />
            </button>
          </div>

        </div>
      </div>
             <div className="bg-gray-50 rounded-xl  border shadow-sm
                        w-full max-w-[890px]  px-10 py-10 h-fit ml-40">
                            <div className='flex gap-30 font-["Roboto"]'>
                               <div>   <div className=' flex items-center justify-center rounded-full w-10 h-10  bg-emerald-200'><div   className=' w-6 h-6 bg-emerald-500'  style={{
    WebkitMask: `url(${locations}) no-repeat center`,
    mask: `url(${locations}) no-repeat center`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
  }}> </div> </div>

                            
            <p>Address</p>
                            <p>4140 Parker Rd. Allentown, <br/>New Mexico 31134</p>
                            </div>

                            <div>
                            <div  className=' flex items-center justify-center rounded-full w-10 h-10  bg-emerald-100'>
                            <div  className='w-6 h-6 bg-emerald-500'  style={{
    WebkitMask: `url(${languages}) no-repeat center`,
    mask: `url(${languages}) no-repeat center`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
  }}> </div> </div>
                                
                                <p>Languages</p>
                                <p>English, Bangla</p>
                            
                            </div>

                            <div>
                            <div  className=' flex items-center justify-center rounded-full w-10 h-10  bg-emerald-200'>
                            <div  className='w-6 h-6 bg-emerald-500'style={{
    WebkitMask: `url(${currencyesss}) no-repeat center`,
    mask: `url(${currencyesss}) no-repeat center`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
  }}> </div> </div>
                                
                                <p>Currency Used</p>
                                <p>  USD</p>
                            </div>
                            <div>
                            <div className=' flex items-center justify-center rounded-full w-10 h-10  bg-emerald-200' >
                            <div  className='w-6 h-6 bg-emerald-500'style={{
    WebkitMask: `url(${distancess}) no-repeat center`,
    mask: `url(${distancess}) no-repeat center`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
  }}> </div> </div>
                                
                                <p>Distance</p>
                            <p>1500 KM</p>
                            </div>
                            

                               </div>
                        </div>



    </>
  )
}
