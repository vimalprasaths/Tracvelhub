import React from 'react'
import { Link } from 'react-router-dom'
import bg from '../assets/images/tourbg.png'

import { MapPin, PhoneCall, Send, MessageCircleQuestion } from 'lucide-react'

export default function Contact() {
  return (
    <>
      <div>

        <div className=" relative w-full h-40 mt-45  ">

          <div className="absolute inset-0 flex flex-col items-center justify-center mt-42">
            <h1 className="text-4xl font-[Geologica] text-[48px] font-bold text-black">Contact Us</h1>

            <p className="mt-2  font-[Roboto] font-semibold text-[20px] text-gray-400 text-sm">
              <Link to="/" className="hover:underline hover:decoration-emerald-200">
                Home
              </Link>{" "}
              /{" "}
              <Link to="/contact" className="hover:underline   hover:decoration-emerald-200">
                Contact
              </Link>
            </p>

          </div>


        </div>

        <img
          src={bg}
          alt="tour "
          className="w-full h-full   "
        />
      </div>

      <div className=' mt-30 flex items-center justify-center '>
        <div className=' w-[344px] h-[249px] border rounded-l-2xl border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-20 h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center  justify-center rounded-2xl  '> <MapPin size={40} color='white' className='items-center' />

            </div>
            <div className='border-dashed rounded-2xl  border-t-4 border-r-4 absolute border-teal-500 w-full -top-2.5 -right-2.5 h-full flex items-center justify-center mb-4 '>  </div>
          </div>
          <div className='mt-2'>
            <p className='font-[Geologica] text-[20px] font-semibold '>Office Address</p>
            <p className='font-[Roboto] text-[16px] mt=2 text-gray-500'> 3517 W. Gray St. Utica,<br />Pennsylvania 57867</p></div>
        </div>


        <div className=' w-[344px] h-[249px] border  border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-20 h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center  justify-center rounded-2xl  '> <PhoneCall size={40} color='white' className='items-center' />

            </div>
            <div className='border-dashed rounded-2xl  border-t-4 border-r-4 absolute border-teal-500 w-full -top-2.5 -right-2.5 h-full flex items-center justify-center mb-4 '>  </div>
          </div>
          <div className='mt-2 text-center' >
            <p className='font-[Geologica] text-[20px] font-semibold '>Phone Number</p>
            <p className='font-[Roboto] text-[16px] mt=2 hover:underline hover:decoration-teal-500 text-gray-400'>458 6666 3333<br />356 9999 8888</p></div>
        </div>


        <div className=' w-[344px] h-[249px] border  border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-20 h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center  justify-center rounded-2xl  '> <Send size={40} color='white' className='items-center' />

            </div>
            <div className='border-dashed rounded-2xl  border-t-4 border-r-4 absolute border-teal-500 w-full -top-2.5 -right-2.5 h-full flex items-center justify-center mb-4 '>  </div>
          </div>
          <div className='mt-2 text-center'>
            <p className='font-[Geologica] text-[20px] font-semibold '>Email Address</p>
            <p className='font-[Roboto] text-[16px] mt=2  text-gray-500 hover:underline hover:decoration-teal-500 '> example@gmail.com<br />yourmail@gmail.com</p></div>
        </div>


        <div className=' w-[344px] h-[249px] border rounded-r-2xl border-gray-400 flex flex-col items-center justify-center'>
          <div className='relative w-20 h-20'>
            <div className='w-full h-full bg-teal-500 flex items-center  justify-center rounded-2xl  '> <MessageCircleQuestion size={40} color='white' className='items-center' />

            </div>
            <div className='border-dashed rounded-2xl  border-t-4 border-r-4 absolute border-teal-500 w-full -top-2.5 -right-2.5 h-full flex items-center justify-center mb-4 '>  </div>
          </div>
          <div className='mt-2 text-center'>
            <p className='font-[Geologica] text-[20px] font-semibold  '>Supports</p>
            <p className='font-[Roboto] text-[16px] mt=2 text-gray-500'>24/7 any time support team <br />
              ready for supports.</p></div>
        </div>





      </div>
     
  
    <div className="bg-gray-100 p-10">
      
      <div className="max-w-4xl mx-auto">
        
        <form className="space-y-6">

          
          <div className="grid md:grid-cols-2 gap-6">
            
           
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter name"
                className="w-full p-4 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>

            
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full p-4 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>

          </div>

         =
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Message
            </label>
            <textarea
              rows="6"
              placeholder="Write Message"
              className="w-full p-4 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-teal-400 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-teal-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-teal-600 transition"
          >
            Send Messages
          </button>

        </form>

      </div>
    </div>

    <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.7760364628575!2d-118.79979812447885!3d34.152071573119535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e82469c2162619%3A0xba03efb7998eef6d!2sCostco%20Wholesale!5e0!3m2!1sen!2sin!4v1770889151758!5m2!1sen!2sin"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  
></iframe>

  

    </>
  )
}
