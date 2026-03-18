import { Link, useNavigate } from "react-router-dom";
import bg from "../assets/images/tourbg.png";
import tour1 from '../assets/images/tour1.jpg'
import tour2 from '../assets/images/tour2.jpg'
import tour3 from '../assets/images/tour3.jpg'
import tour5 from '../assets/images/tour5.jpg'
import tour6 from '../assets/images/tour6.jpg'
import tour7 from '../assets/images/tour7.jpg'
import tour8 from '../assets/images/tour8.jpg'
import tour9 from '../assets/images/tour9.jpg'
import tour4 from '../assets/images/tour4.jpg'
import { MapPin } from "lucide-react";

export default function TourHeader() {

  const navigate = useNavigate();

  return (
    <>
      <div>
        <div >
          <div className=" relative w-full h-40 mt-45  ">
            <div className="absolute inset-0 flex flex-col items-center justify-center mt-42">
              <h1 className="text-4xl font-[Geologica] text-[48px] font-bold text-black">Our Tours</h1>

              <p className="mt-2  font-[Roboto] font-semibold text-[20px] text-gray-400 text-sm">
                <Link to="/" className="hover:underline hover:decoration-emerald-200">
                  Home
                </Link>{" "}
                /{" "}
                <Link to="/tours" className="hover:underline   hover:decoration-emerald-200">
                  Tour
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

        <div className="mt-15">
          <div className="flex justify-center gap-8">
            <div className='relative overflow-hidden
          '>
              <img
                src={tour1}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className='absolute inset-0 bottom-9 bg-black/50 rounded-2xl'></div>
              <p className='bg-amber-400  text-center font-[Roboto] w-18 font-semibold  rounded absolute inset-5 h-5'>40% off</p>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$385</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100 "> Over Turkish Waves</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>US, Alaska</span>

              </div>





            </div>


            <div className='relative overflow-hidden
      '>
              <img
                src={tour2}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>
              <p className='bg-amber-400  text-center font-[Roboto] w-18 font-semibold  rounded absolute inset-5 h-5'>60% off</p>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$395</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100 ">Over Rome Waves</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>Rome</span>

              </div>





            </div>

            <div className='relative overflow-hidden
      '>
              <img
                src={tour3}
                alt="tour"
                className=" rounded-2xl"
              /> <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>
              <p className='bg-amber-400  text-center font-[Roboto] w-18 font-semibold  rounded absolute inset-5 h-5'>20% off</p>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$365</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"> Over United Waves</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>US, Florida</span>

              </div>





            </div>




          </div>

          <div className="flex justify-center gap-8 mt-10">
            <div className='relative overflow-hidden
          '>
              <img
                src={tour4}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>
              <p className='bg-amber-400  text-center font-[Roboto] w-18 font-semibold  rounded absolute inset-5 h-5'>20% off</p>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$245</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"> Cape Town, South Africa</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>Cape Town</span>

              </div>





            </div>


            <div className='relative overflow-hidden
      '>
              <img
                src={tour5}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$548</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100">New York City
              </p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>New York </span>

              </div>





            </div>

            <div className='relative overflow-hidden
      '>
              <img
                src={tour6}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>
              <p className='bg-amber-400  text-center font-[Roboto] w-18 font-semibold  rounded absolute inset-5 h-5'>20% off</p>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$325</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"> Santiago, Chile</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>Chile</span>

              </div>





            </div>



          </div>
          <div className="flex justify-center gap-8 mt-10 ">
            <div className='relative overflow-hidden
      '>
              <img
                src={tour7}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>

              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$362</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"> Marrakech, Morocco</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>Morrocco</span>

              </div>





            </div>

            <div className='relative overflow-hidden
            '>
              <img
                src={tour8}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>

              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$253</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"> Great Barrier Reef</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>Rome</span>

              </div>





            </div>

            <div className='relative  overflow-hidden
             '>
              <img
                src={tour9}
                alt="tour"
                className=" rounded-2xl"
              />
              <div className="absolute inset-0 bottom-9 bg-black/50 rounded-2xl"></div>
              <p className='bg-amber-400  text-center font-[Roboto] w-18 font-semibold  rounded absolute inset-5 h-5'>60% off</p>
              <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
              <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$658</span>
                <span className='text-[24px] '>.00</span></p>
              <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block  hover:text-[#1bbc9b]
    transition-colors duration-300

    after:content-['']
    after:absolute after:left-0 after:-bottom-1
    after:w-full after:h-[2px]
    after:bg-[#1bbc9b]
    after:scale-x-0 after:origin-left
    after:transition-transform after:duration-300
    hover:after:scale-x-100"> Bali, Indonesia</p>
              <div className='flex gap-2  absolute  bottom-13 left-4'>
                <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                <span className=''> <MapPin size={20} className='text-white' /></span>
                <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>US Florida</span>

              </div>





            </div>

          </div>
          <div className=" flex justify-center">
            <button onClick={() => navigate("/tours/toursdetail")} className="bg-[#1bbc9b] w-42 h-12 flex items-center justify-center text-[18px] font-[Roboto] text-white rounded-3xl text-center hover:bg-black ">Load More Tours</button>
          </div>
        </div>
      </div>


    </>
  );
}
