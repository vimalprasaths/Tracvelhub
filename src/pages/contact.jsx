import React from 'react'
import { Link } from 'react-router-dom'
import bg from '../assets/images/tourbg.png'

import { MapPin, PhoneCall, Send, MessageCircleQuestion } from 'lucide-react'

export default function Contact() {
  return (
    <>
      <div>

        <div className=" relative w-full h-32 sm:h-40 mt-32 sm:mt-45">

          <div className="absolute inset-0 flex flex-col items-center justify-center mt-28 sm:mt-42 px-4 text-center">
            <h1 className="text-2xl sm:text-4xl font-[Geologica] sm:text-[48px] font-bold text-black">Contact Us</h1>

            <p className="mt-2 font-[Roboto] font-semibold text-sm sm:text-[20px] text-gray-400">
              <Link to="/" className="hover:underline hover:decoration-emerald-200">
                Home
              </Link>{" "}
              /{" "}
              <Link to="/contact" className="hover:underline hover:decoration-emerald-200">
                Contact
              </Link>
            </p>

          </div>

        </div>

        <img
          src={bg}
          alt="tour "
          className="w-full h-full object-cover"
        />
      </div>

      <div className='mt-16 sm:mt-30 flex flex-col lg:flex-row flex-wrap items-center justify-center gap-6 px-4'>
        
        <div className='w-full sm:w-[344px] h-[249px] border rounded-2xl lg:rounded-l-2xl border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-16 h-16 sm:w-20 sm:h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center justify-center rounded-2xl'>
              <MapPin size={32} className="sm:w-[40px] sm:h-[40px]" color='white' />
            </div>
            <div className='border-dashed rounded-2xl border-t-4 border-r-4 absolute border-teal-500 w-full -top-2 -right-2 h-full'></div>
          </div>
          <div className='mt-2 text-center px-2'>
            <p className='font-[Geologica] text-base sm:text-[20px] font-semibold'>Office Address</p>
            <p className='font-[Roboto] text-sm sm:text-[16px] text-gray-500'>3517 W. Gray St. Utica,<br />Pennsylvania 57867</p>
          </div>
        </div>

        <div className='w-full sm:w-[344px] h-[249px] border border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-16 h-16 sm:w-20 sm:h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center justify-center rounded-2xl'>
              <PhoneCall size={32} className="sm:w-[40px] sm:h-[40px]" color='white' />
            </div>
            <div className='border-dashed rounded-2xl border-t-4 border-r-4 absolute border-teal-500 w-full -top-2 -right-2 h-full'></div>
          </div>
          <div className='mt-2 text-center px-2'>
            <p className='font-[Geologica] text-base sm:text-[20px] font-semibold'>Phone Number</p>
            <p className='font-[Roboto] text-sm sm:text-[16px] text-gray-400'>458 6666 3333<br />356 9999 8888</p>
          </div>
        </div>

        <div className='w-full sm:w-[344px] h-[249px] border border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-16 h-16 sm:w-20 sm:h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center justify-center rounded-2xl'>
              <Send size={32} className="sm:w-[40px] sm:h-[40px]" color='white' />
            </div>
            <div className='border-dashed rounded-2xl border-t-4 border-r-4 absolute border-teal-500 w-full -top-2 -right-2 h-full'></div>
          </div>
          <div className='mt-2 text-center px-2'>
            <p className='font-[Geologica] text-base sm:text-[20px] font-semibold'>Email Address</p>
            <p className='font-[Roboto] text-sm sm:text-[16px] text-gray-500'>example@gmail.com<br />yourmail@gmail.com</p>
          </div>
        </div>

        <div className='w-full sm:w-[344px] h-[249px] border rounded-2xl lg:rounded-r-2xl border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-16 h-16 sm:w-20 sm:h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center justify-center rounded-2xl'>
              <MessageCircleQuestion size={32} className="sm:w-[40px] sm:h-[40px]" color='white' />
            </div>
            <div className='border-dashed rounded-2xl border-t-4 border-r-4 absolute border-teal-500 w-full -top-2 -right-2 h-full'></div>
          </div>
          <div className='mt-2 text-center px-2'>
            <p className='font-[Geologica] text-base sm:text-[20px] font-semibold'>Supports</p>
            <p className='font-[Roboto] text-sm sm:text-[16px] text-gray-500'>24/7 any time support team <br />ready for supports.</p>
          </div>
        </div>

      </div>

      <div className="bg-gray-100 p-4 sm:p-10">
        <div className="max-w-4xl mx-auto">
          <form className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">

              <div>
                <label className="block mb-2 font-semibold text-gray-700 text-sm sm:text-base">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter name"
                  className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold text-gray-700 text-sm sm:text-base">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
              </div>

            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700 text-sm sm:text-base">
                Message
              </label>
              <textarea
                rows="6"
                placeholder="Write Message"
                className="w-full p-3 sm:p-4 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto bg-teal-500 text-white px-6 sm:px-8 py-3 rounded-xl font-semibold hover:bg-teal-600 transition text-sm sm:text-base"
            >
              Send Messages
            </button>

          </form>
        </div>
      </div>

      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.7760364628575!2d-118.79979812447885!3d34.152071573119535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e82469c2162619%3A0xba03efb7998eef6d!2sCostco%20Wholesale!5e0!3m2!1sen!2sin!4v1770889151758!5m2!1sen!2sin"
        width="100%"
        height="350"
        className="sm:h-[450px]"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
      ></iframe>

    </>
  )
}