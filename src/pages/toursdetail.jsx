import { Link } from "react-router-dom";
import bg from '../assets/images/tourbg.png'
import tourfam from '../assets/images/tourfamily.jpg'
import tourdetail1 from '../assets/images/tourdetail1.jpg'
import tourdetail2 from '../assets/images/tourdetail2.jpg'
import tourdetail3 from '../assets/images/tourdetail3.jpg'
import tourdetail4 from '../assets/images/tourdetail4.jpg'
import BookingForm from "./bookingform";
import tour1 from '../assets/images/tour1.jpg'
import tour2 from '../assets/images/tour2.jpg'
import { Check, MapPin, X, Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function Toursdetail() {
    const [active, setActive] = useState(null);

    return (
        <>
            <div>
                <div>

                    <div className=" relative w-full h-40 mt-50 ">

                        <div className="absolute inset-0 flex flex-col items-center justify-center mt-42">
                            <h1 className="text-4xl font-[Geologica] text-[48px] font-bold text-black">Dubai, Emirates</h1>

                            <p className="mt-2  font-[Roboto] font-semibold text-[20px] text-gray-400 text-sm">
                                <Link to="/" className="hover:underline hover:decoration-emerald-200">
                                    Home
                                </Link>{" "}
                                /{" "}
                                <Link to="/tours" className="hover:underline   hover:decoration-emerald-200">
                                    Tour
                                </Link>
                                {" "}
                                /{" "}
                                <Link to="/toursdetail" className="hover:underline   hover:decoration-emerald-200">
                                    Tourdetail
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
                <div className="mt-40 flex  gap-50">
                    <img src={tourfam} alt="tourfamily" className="rounded-4xl translate-x-30" />
                    <BookingForm />
                </div>

            </div>
            <div className=" translate-x-30 ">
                <p className="font-[Geologica]  mt-5 text-black font-bold text-[28px]">Overview</p>
                <p className="font-[Roboto] mt-4 text-gray-400 text-[15px]"> You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk,<br /> and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero, right? But operational emissions are  <br />just one part of the net-zero picture: your money, too, has a carbon cost attached.</p>
                <p className="font-[Roboto] mt-4 text-gray-400 text-[15px]">Cras varius. Donec vitae orci sed dolor rutrum auctor. Fusce egestas elit eget lorem. Suspendisse nisl elit, rhoncus eget elementum  <br />acondimentum eget, diam. Nam at tortor in tellus interdum sagitliquam lobortis. Donec orci lectus, aliquam ut, faucibus non,  <br />euismod id, nulla. Curabitur blandit mollis lacus. Nam adipiscing. Vestibulum eu odio. Vivamus laoreet. mavailable market standard <br /> dummy text available market industry Lorem Ipsum simply dummy text of free available market. There are many variations of  <br />passages of Lorem Ipsum available, but the majority have suffered alteration</p>
                <p className="font-[Geologica] mt-5 text-black font-bold text-[28px]"> Included / Excluded</p>
                <p className="font-[Roboto] text-gray-400 mt-4 text-[15px]">You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk,<br /> and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero, right? But operational emissions are  <br />just one part of the net-zero picture: your money, too, has a carbon cost attached.</p>


                <div className=" mt-7 flex gap-20">

                    <div>
                        <div className="flex items-center gap-3">
                            <span className="w-6 h-6  rounded-full bg-[#1bbc9b] flex items-center justify-center">
                                <Check size={14} className="text-white" />
                            </span>
                            <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                        </div>

                        <div className="flex items-center mt-2 gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                                <Check size={14} className="text-white" />
                            </span>
                            <p className="text-gray-600">Professional tour guide</p>
                        </div>

                        <div className="flex items-center mt-2 gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                                <Check size={14} className="text-white" />
                            </span>
                            <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center  mt-2 gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                                <X size={14} className="text-white" />
                            </span>
                            <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                        </div>

                        <div className="flex items-center mt-2  gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                                <Check size={14} className="text-white" />
                            </span>
                            <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                        </div>

                        <div className="flex items-center mt-2  gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                                <X size={14} className="text-white" />
                            </span>
                            <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                        </div>

                    </div>

                </div>

                <p className="font-[Geologica]  mt-5 text-black font-bold text-[28px]">Top Highlights</p>
                <p className="font-[Roboto] text-gray-400 mt-4 text-[15px]">You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk,<br /> and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero, right? But operational emissions are <br /> just one part of the net-zero picture: your money, too, has a carbon cost attached.</p>
                <div className="mt-5">
                    <div className="flex items-center  mt-2 gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                            <X size={14} className="text-white" />
                        </span>
                        <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                    </div><div className="flex items-center  mt-2 gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                            <X size={14} className="text-white" />
                        </span>
                        <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                    </div><div className="flex items-center  mt-2 gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                            <X size={14} className="text-white" />
                        </span>
                        <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                    </div><div className="flex items-center  mt-2 gap-3">
                        <span className="w-6 h-6 rounded-full bg-[#1bbc9b] flex items-center justify-center">
                            <X size={14} className="text-white" />
                        </span>
                        <p className="text-gray-600">Breakfast, lunch, and dinner.</p>
                    </div>
                </div>

                <div>
                    <p className="font-[Geologica]  mt-5 text-black font-bold text-[28px]">Gallery</p>
                    <p className="font-[Roboto] text-gray-400 mt-4 text-[15px]">You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk,<br /> and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero, right? But operational emissions are <br /> just one part of the net-zero picture: your money, too, has a carbon cost attached.</p>
                </div>
                <div className="flex gap-5 mt-5">
                    <div >
                        <img src={tourdetail1} className="rounded-4xl" alt="detail1" />
                        <img src={tourdetail2} className="rounded-4xl mt-5" alt="detail2" />
                    </div>
                    <div className="flex gap-4">
                        <img src={tourdetail3} className="rounded-4xl" alt="detail3" />
                        <img src={tourdetail4} className="rounded-4xl" alt="detail4" />
                    </div>
                </div>
                <p className="font-[Geologica]  mt-5 text-black font-bold text-[28px]">Itinerary</p>
                <p className="font-[Roboto] text-gray-400 mt-4 text-[15px]">You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk,<br /> and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero, right? But operational emissions are <br /> just one part of the net-zero picture: your money, too, has a carbon cost attached.</p>
                <div className="flex gap-5 ">
                    <span className="w-8 h-8 rounded-full bg-[#8fd8c9] flex items-center mt-6 justify-center">
                        <MapPin size={14} className="text-white " />
                    </span>
                    <div className="gap-[520px] flex">
                        <p className="font-[Geologica]  mt-5 text-black font-normal text-[20px]">DAY 1 - Arrival and Orientation</p>
                        <button
                            onClick={() => setActive(active === 1 ? null : 1)}
                            className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center mt-8"
                        >
                            {active === 1 ? <Minus size={16} /> : <Plus size={16} />}
                        </button>
                    </div>


                </div>
                {active === 1 && (
                    <div className="mt-4 text-gray-700 leading-relaxed">
                        You’ve switched your charity’s office to renewable energy.
                        You’ve cut most flights. The office fridge is stacked high with<br />
                        oat milk, and lycra-clad staff are proudly showing off their
                        subsidised bicycles. On your way to net-zero, right? But<br />
                        operational emissions are just one part of the net-zero picture:
                        your money, too, has a carbon cost attached.
                    </div>

                )}
                <div className="mt-10  w-215 border-t border-gray-400"></div>




                <div className="flex gap-5 ">
                    <span className="w-8 h-8 rounded-full bg-[#8fd8c9] flex items-center mt-6 justify-center">
                        <MapPin size={14} className="text-white " />
                    </span>
                    <div className="gap-[520px] flex">
                        <p className="font-[Geologica]  mt-5 text-black font-normal text-[20px]">DAY 1 - Arrival and Orientation</p>
                        <button
                            onClick={() => setActive(active === 2 ? null : 2)}
                            className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center mt-8"
                        >
                            {active === 2 ? <Minus size={16} /> : <Plus size={16} />}
                        </button>
                    </div>

                </div>
                {active === 2 && (
                    <div className="mt-4 text-gray-700 leading-relaxed">
                        You’ve switched your charity’s office to renewable energy.
                        You’ve cut most flights. The office fridge is stacked high with<br />
                        oat milk, and lycra-clad staff are proudly showing off their
                        subsidised bicycles. On your way to net-zero, right? But<br />
                        operational emissions are just one part of the net-zero picture:
                        your money, too, has a carbon cost attached.
                    </div>

                )}
                <div className="mt-10  w-215 border-t border-gray-400"></div>

                <div className="flex gap-5 ">
                    <span className="w-8 h-8 rounded-full bg-[#8fd8c9] flex items-center mt-6 justify-center">
                        <MapPin size={14} className="text-white " />
                    </span>
                    <div className="gap-[520px] flex">
                        <p className="font-[Geologica]  mt-5 text-black font-normal text-[20px]">DAY 1 - Arrival and Orientation</p>
                        <button
                            onClick={() => setActive(active === 3 ? null : 3)}
                            className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center mt-8"
                        >
                            {active === 3 ? <Minus size={16} /> : <Plus size={16} />}
                        </button>
                    </div>


                </div>
                {active === 3 && (
                    <div className="mt-4 text-gray-700 leading-relaxed">
                        You’ve switched your charity’s office to renewable energy.
                        You’ve cut most flights. The office fridge is stacked high with<br />
                        oat milk, and lycra-clad staff are proudly showing off their
                        subsidised bicycles. On your way to net-zero, right? But<br />
                        operational emissions are just one part of the net-zero picture:
                        your money, too, has a carbon cost attached.
                    </div>

                )}
                <div className="mt-10  w-215 border-t border-gray-400"></div>
                <div className="flex gap-5 ">
                    <span className="w-5 h-5 rounded-full bg-[#8fd8c9] flex items-center mt-6 justify-center">
                        <MapPin size={14} className="text-white " />
                    </span>
                    <div className="gap-[529px] flex">
                        <p className="font-[Geologica]  mt-5 text-black font-normal text-[20px]">DAY 1 - Arrival and Orientation</p>
                        <button
                            onClick={() => setActive(active === 4 ? null : 4)}
                            className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center mt-8"
                        >
                            {active === 4 ? <Minus size={16} /> : <Plus size={16} />}
                        </button>
                    </div>


                </div>
                {active === 4 && (
                    <div className="mt-4 text-gray-700 leading-relaxed">
                        You’ve switched your charity’s office to renewable energy.
                        You’ve cut most flights. The office fridge is stacked high with<br />
                        oat milk, and lycra-clad staff are proudly showing off their
                        subsidised bicycles. On your way to net-zero, right? But<br />
                        operational emissions are just one part of the net-zero picture:
                        your money, too, has a carbon cost attached.
                    </div>

                )}
                <div className="mt-10  w-215 border-t border-gray-400"></div>
                <p className="font-[Geologica]  mt-5 text-black font-bold text-[28px]">See Map</p>
                <div className="mt-4 text-gray-700 leading-relaxed">
                    You’ve switched your charity’s office to renewable energy. You’ve cut most flights. The office fridge is stacked high with oat milk, <br />and lycra-clad staff are proudly showing off their subsidised bicycles. On your way to net-zero.
                </div>

                <div className="mt-10">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.7760364628575!2d-118.79979812447885!3d34.152071573119535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80e82469c2162619%3A0xba03efb7998eef6d!2sCostco%20Wholesale!5e0!3m2!1sen!2sin!4v1770789371803!5m2!1sen!2sin"
                        className="w-1/2 h-[450px]"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"

                        title="Google Map"
                    ></iframe>
                </div>

                <p className="font-[Geologica]  mt-5 text-black font-bold text-[28px]">Related Tour</p>
                <div className="flex mt-5 gap-5">
                <div className='relative overflow-hidden
                          '>
                    <img
                        src={tour1}
                        alt="tour"
                        className=" rounded-2xl"
                    />
                    <div className='absolute inset-0 bottom-9 bg-black/50 rounded-2xl'></div>
                    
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
                    <div className='absolute inset-0 bottom-9 bg-black/50 rounded-2xl'></div>
                    
                    <p className='bg-[#1bbc9b] text-center text-white font-[Roboto] w-20 font-semibold  rounded absolute bottom-41 left-4 h-6'>Featured</p>
                    <p className=' text-center text-white font-[Geologica]  font-semibold  absolute bottom-29 left-4.5'><span className='text-[32px]'>$395</span>
                        <span className='text-[24px] '>.00</span></p>
                    <p className="text-white font-[Geologica]  font-semibold  absolute bottom-21 text-[24px] left-4.5 relative inline-block hover:text-[#1bbc9b]
                    transition-colors duration-300
                
                    after:content-['']
                    after:absolute after:left-0 after:-bottom-1
                    after:w-full after:h-[2px]
                    after:bg-[#1bbc9b]
                    after:scale-x-0 after:origin-left
                    after:transition-transform after:duration-300
                    hover:after:scale-x-100 "> Over Rome Waves</p>
                    <div className='flex gap-2  absolute  bottom-13 left-4'>
                        <span className='bg-[#1bbc9b] text-center text-[14px] text-white font-[Roboto] w-7 font-semibold  rounded  h-5'>5.0</span>
                        <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>245 Ratting</span>
                        <span className=' mt-1.5  w-0.5 h-4 bg-gray-500 '></span>
                        <span className=''> <MapPin size={20} className='text-white' /></span>
                        <span className=' text-white font-[Roboto] font-semibold  text-[16px]  '>Rome</span>

                    </div>


                </div>
                </div>

            </div>



















        </>
    );
}
