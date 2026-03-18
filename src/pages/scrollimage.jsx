import React from 'react'
import right from '../assets/images/homeright.png'
import left from '../assets/images/homeleft.png'
import searchleft from '../assets/images/searchbarleft.png'
import searchright from '../assets/images/searchbarright.png'

export default function Scrollimage() {
    return (
        <>
            <img
                src={left}
                alt="left image"
                className="
              hidden lg:block
              absolute left-10 top-[60%] -translate-y-1/2
              w-[138px] h-[251px]
              object-cover rounded-full
            "
            />

            <img
                src={right}
                alt="right image"
                className="
          hidden lg:block
          absolute right-10 top-[25%] -translate-y-1/2
          w-[138px] h-[251px]
          object-cover rounded-full
        "
            />


            <div className='  flex justify-center    ' >

                <img
                    src={searchleft}
                    alt="left image"
                    className="
    hidden lg:block
    absolute left-10 top-[50%] -translate-y-1/2
    w-[100px] h-[100px]
    object-cover rounded-full
    shadow-lg
  "
                />
                <img
                    src={searchright}
                    alt="right image"
                    className="
    hidden lg:block
    absolute right-10 top-[50%] -translate-y-1/2
    w-[100px] h-[100px]
    object-cover rounded-full
    shadow-lg
  "
                />

            </div>


        </>
    )
}
