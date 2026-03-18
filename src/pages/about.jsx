import { useNavigate, Link } from "react-router-dom";
import { Briefcase, Signpost, ArrowUpRight, Plus } from "lucide-react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

import bg from '../assets/images/tourbg.png'
import bag from "../assets/images/homeleft1.jpg";
import circle1 from "../assets/images/circle1.jpg";
import circle2 from "../assets/images/circle2.jpg";
import circle3 from "../assets/images/circle3.jpg";
import about1 from '../assets/images/about1.jpg'
import about2 from '../assets/images/about2.jpg'
import about4 from '../assets/images/about4.jpg'
import about3 from '../assets/images/about3.jpg'
import about5 from '../assets/images/about5.jpg'
import about6 from '../assets/images/about6.jpg'
import about7 from '../assets/images/about7.jpg'
import about8 from '../assets/images/about8.jpg'
import about9 from '../assets/images/about9.jpg'
import about10 from '../assets/images/about10.jpg'
import about11 from '../assets/images/about11.jpg'
import about12 from '../assets/images/about12.jpg'
import down1 from '../assets/images/aboutdown1.jpg'
import down2 from '../assets/images/aboutdown2.jpg'
import down3 from '../assets/images/aboutdown3.jpg'
import down4 from '../assets/images/aboutdown4.jpg'
import circleb from '../assets/images/aboutcicle1.jpg'
import circleb2 from '../assets/images/aboutcicle2.jpg'
import circleb3 from '../assets/images/aboutcircle3.jpg'
import circleb4 from '../assets/images/aboutcircle4.jpg'
import last1 from '../assets/images/last1.jpg'
import last2 from '../assets/images/last2.jpg'
import last3 from '../assets/images/last3.jpg'
import last4 from '../assets/images/last4.jpg'
import last5 from '../assets/images/last5.jpg'

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      <div>

        <div className=" relative w-full h-40 mt-45  ">

          <div className="absolute inset-0 flex flex-col items-center justify-center mt-42">
            <h1 className="text-4xl font-[Geologica] text-[48px] font-bold text-black">About US</h1>

            <p className="mt-2  font-[Roboto] font-semibold text-[20px] text-gray-400 text-sm">
              <Link to="/" className="hover:underline hover:decoration-emerald-200">
                Home
              </Link>{" "}
              /{" "}
              <Link to="/about" className="hover:underline   hover:decoration-emerald-200">
                About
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



      <div className="mt-30">
        <div className="flex items-center justify-center gap-20 px-10">


          <div className="relative w-[500px]">


            <svg
              className="absolute -top-6 -right-6 -z-10"
              width="520"
              height="520"
              viewBox="0 0 520 520"
              fill="none"
            >
              <rect
                x="10"
                y="10"
                width="500"
                height="500"
                rx="60"
                stroke="#4fd1c5"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg>


            <img
              src={bag}
              className="w-full rounded-2xl object-cover"
              alt="travel"
            />


            <div className="absolute bottom-6 right-6 translate-x-1/2 translate-y-1/2 w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-lg">

              <div className="w-28 h-28 bg-[#1bbc9b] rounded-full flex items-center justify-center">
                <ArrowUpRight size={40} className="text-white" />
              </div>

            </div>
          </div>


          <div>
            <p className="font-[Caveat] text-[#1bbc9b] text-[30px]">
              Why we are
            </p>

            <h2 className="font-[Geologica] text-[48px] font-bold">
              Why Choose Us
            </h2>

            <p className="font-[Roboto] text-gray-500 text-[20px] mt-4">
              Content of a page when looking at layout the point <br />
              of using lorem the is Ipsum less
            </p>


            <div className="flex flex-col mt-10 gap-10">

              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-[#1bbc9b] flex items-center justify-center shrink-0">
                  <Briefcase size={28} className="text-white" />
                </div>

                <div>
                  <h3 className="font-[Geologica] text-[24px] font-semibold">
                    Personalized Trips
                  </h3>

                  <p className="font-[Roboto] text-gray-500 text-[16px] mt-2">
                    Content of a page when looking at layout the point of using lorem Ipsum less normal
                  </p>
                </div>
              </div>


              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-[#1bbc9b] flex items-center justify-center shrink-0">
                  <Signpost size={28} className="text-white" />
                </div>

                <div>
                  <h3 className="font-[Geologica] text-[24px] font-semibold">
                    Trusted Travel Guide
                  </h3>

                  <p className="font-[Roboto] text-gray-500 text-[16px] mt-2">
                    Content of a page when looking at layout the point of using lorem Ipsum less normal
                  </p>
                </div>
              </div>


              <div className="flex items-center gap-10 mt-6">

                <button
                  onClick={() => navigate("/contact")}
                  className="bg-[#1bbc9b] text-white px-10 h-14 rounded-full hover:bg-black transition duration-300"
                >
                  Start Booking
                </button>


                <div className="flex items-center">
                  <img
                    src={circle1}
                    alt=""
                    className="w-14 h-14 rounded-full border-2 border-white -ml-4"
                  />
                  <img
                    src={circle2}
                    alt=""
                    className="w-14 h-14 rounded-full border-2 border-white -ml-4"
                  />
                  <img
                    src={circle3}
                    alt=""
                    className="w-14 h-14 rounded-full border-2 border-white -ml-4"
                  />
                  <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center -ml-4">
                    <Plus size={20} />
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>
      </div>


      <div className="mt-32 text-center">
        <p className="font-[Caveat] text-[#1bbc9b] text-[30px]">
          Our beautiful moment
        </p>

        <h2 className="font-[Geologica] text-[40px] font-bold mt-2">
          Recent Gallery
        </h2>

        <p className="font-[Roboto] text-gray-500 text-[18px] mt-4">
          Content of a page when looking at layout the point <br />
          of using lorem the is Ipsum less
        </p>
      </div>
      <div className="flex justify-center mt-20">
        <div className="grid grid-cols-5    r grid-rows-4 gap-6 w-[1000px] auto-rows-[180px]">


          <div className="col-start-1 row-start-1 row-span-2">
            <img src={about1} className="w-full h-full object-cover rounded-3xl" />
          </div>

          <div className="col-start-1 row-start-3">
            <img src={about2} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-1 row-start-4">
            <img src={about4} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-2 row-start-1">
            <img src={about3} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-2 row-start-2">
            <img src={about5} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-2 row-start-3 row-span-2">
            <img src={about6} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-3 row-start-1 row-span-2">
            <img src={about7} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-3 row-start-3 row-span-2 col-span-2">
            <img src={about8} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-4 row-start-1 ">
            <img src={about9} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-4 row-start-2 ">
            <img src={about10} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-5 row-start-1  row-span-2">
            <img src={about11} className="w-full h-full object-cover rounded-3xl" />
          </div>
          <div className="col-start-5 row-start-3  row-span-2">
            <img src={about12} className="w-full h-full object-cover rounded-3xl" />
          </div>
        </div>
      </div>

      <div className="bg-[#021713] w-full h-150 mt-20 relative ">
        <div className="flex justify-center gap-5 items-center">
          <div>
            <div className="w-[384px]  top-15  left-60 absolute  h-[479px]">
              <img src={down1} className="absoute object-cover rounded-full w-full h-full " />
            </div>

            <div className="absolute  top-15 left-162   w-40 h-60">
              <img src={down3} className="absoute object-cover rounded-full w-full h-full" />
              <img src={down4} className="absoute object-cover rounded-full mt-5 w-full h-full" />
            </div>
            <div className=" w-35 absolute top-20 left-130 h-35">
              <img src={down2} className="absoute object-cover rounded-full w-full h-full" />
            </div>
          </div>
          <div className="mt-13 ">

            <div className="absolute
           ">

              <div className="relative w-[600px] rounded-3xl border border-dashed border-white/20 p-16">


                <div className="grid grid-cols-2 grid-rows-2 text-white relative">


                  <div className="absolute left-1/2 top-0 h-full w-[1px] bg-white/20 -translate-x-1/2"></div>


                  <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 -translate-y-1/2"></div>


                  <div className="p-8">
                    <h1 className="text-5xl font-bold">10k</h1>
                    <p className="text-white/70 mt-4 leading-7">
                      Our happy Customers <br /> around the world
                    </p>
                  </div>


                  <div className="p-8">
                    <h1 className="text-5xl font-bold">178</h1>
                    <p className="text-white/70 mt-4 leading-7">
                      Our happy Customers <br /> around the world
                    </p>
                  </div>


                  <div className="p-8">
                    <h1 className="text-5xl font-bold">24M</h1>
                    <p className="text-white/70 mt-4 leading-7">
                      Our happy Customers <br /> around the world
                    </p>
                  </div>


                  <div className="p-8">
                    <h1 className="text-5xl font-bold">125</h1>
                    <p className="text-white/70 mt-4 leading-7">
                      Our happy Customers <br /> around the world
                    </p>
                  </div>

                </div>


                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                    w-28 h-28 bg-teal-500 rounded-full 
                    flex items-center justify-center 
                    border-4 border-white/20">

                  <span className="text-4xl font-bold text-white">4.8</span>

                </div>

              </div>

            </div>

          </div>
        </div>


      </div>


      <div className="mt-25 text-center">
        <p className="font-[Caveat] text-[#1bbc9b]  font-semibold text-[30px]">
          Meet With Our Guide
        </p>

        <h2 className="font-[Geologica] text-[40px] font-bold mt-2">
          Tour Guide
        </h2>

        <p className="font-[Roboto] text-gray-500 text-[18px] mt-4">
          Content of a page when looking at layout the point <br />
          of using lorem the is Ipsum less
        </p>
      </div>


      <div className="flex items-center justify-center gap-10 mt-30">
        <div className="relative w-[320px] bg-gray-100 rounded-3xl pt-20 pb-10 text-center shadow-">
          <div className=" absolute -top-12 left-1/2 -translate-x-1/2">
            <img src={circleb} className=" object-cover border-white border-4 w-32 h-32 rounded-full" />
          </div>
          <h2 className="text-2xl font-semibold font-[Geologica] text-gray-800">
            Mike Hardson
          </h2>
          <p className="text-teal-500 font-[Roboto] mt-2">
            Tourist Guide
          </p>
          <div className="flex justify-center gap-4 mt-6">

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Facebook className="fab fa-facebook-f" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              <Twitter className="fab fa-twitter" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Linkedin className="fab fa-linkedin-in" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Instagram className="fab fa-instagram" />
            </div>

          </div>




        </div>

        <div className="relative w-[320px] bg-gray-100 rounded-3xl pt-20 pb-10 text-center shadow-">
          <div className=" absolute -top-12 left-1/2 -translate-x-1/2">
            <img src={circleb2} className=" object-cover border-white border-4 w-32 h-32 rounded-full" />
          </div>
          <h2 className="text-2xl font-semibold font-[Geologica] text-gray-800">
            Leslie Alexander
          </h2>
          <p className="text-teal-500 font-[Roboto] mt-2">
            Tourist Guide
          </p>
          <div className="flex justify-center gap-4 mt-6">

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Facebook className="fab fa-facebook-f" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              <Twitter className="fab fa-twitter" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Linkedin className="fab fa-linkedin-in" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Instagram className="fab fa-instagram" />
            </div>

          </div>




        </div>


        <div className="relative w-[320px] bg-gray-100 rounded-3xl pt-20 pb-10 text-center shadow-">
          <div className=" absolute -top-12 left-1/2 -translate-x-1/2">
            <img src={circleb3} className=" object-cover border-white border-4 w-32 h-32 rounded-full" />
          </div>
          <h2 className="text-2xl font-semibold font-[Geologica] text-gray-800">
            Annette Black
          </h2>
          <p className="text-teal-500 font-[Roboto] mt-2">
            Tourist Guide
          </p>
          <div className="flex justify-center gap-4 mt-6">

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Facebook className="fab fa-facebook-f" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              <Twitter className="fab fa-twitter" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Linkedin className="fab fa-linkedin-in" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Instagram className="fab fa-instagram" />
            </div>

          </div>




        </div>

        <div className="relative w-[320px] bg-gray-100 rounded-3xl pt-20 pb-10 text-center shadow-">
          <div className=" absolute -top-12 left-1/2 -translate-x-1/2">
            <img src={circleb4} className=" object-cover border-white border-4 w-32 h-32 rounded-full" />
          </div>
          <h2 className="text-2xl font-semibold font-[Geologica] text-gray-800">
            Guy Hawkins
          </h2>
          <p className="text-teal-500 font-[Roboto] mt-2">
            Tourist Guide
          </p>
          <div className="flex justify-center gap-4 mt-6">

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Facebook className="fab fa-facebook-f" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              <Twitter className="fab fa-twitter" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Linkedin className="fab fa-linkedin-in" />
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-teal-500 hover:text-white transition">
              < Instagram className="fab fa-instagram" />
            </div>

          </div>




        </div>








      </div>


      <div className=" w-full bg-gray-100 h-[1000px]">
      
        <div className="flex  mt-10 ml-30  items-center gap-10">
          <div>
            <img src={last1} className="rounded-full" />
          </div>
          <div>
            <img src={last2} className="rounded-full" />
            <img src={last3} className="rounded-full mt-8" />
            <img src={last4} className="rounded-full mt-8" />
          </div>
          <div>
            <img src={last5} className="rounded-full" />
          </div>
        </div>
        </div>
      











    </>
  );
}
