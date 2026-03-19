import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Signpost } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import bag from "../assets/images/homeleft1.jpg";
import why from '../assets/images/backgroundwhy.png'
import card1 from "../assets/images/destinationcard1.jpg";
import card2 from "../assets/images/destinationcard2.jpg";
import card3 from "../assets/images/destinationcard3.jpg";
import card4 from "../assets/images/destinationcard4.jpg";

export default function Destination() {
  return (
    <>
      <section className="py-20">

        <div className="relative z-10 text-center">
          <h5 className="font-['Caveat'] text-[30px] text-[#1bbc9b] font-semibold mb-4">
            Destinations
          </h5>
          <h1 className="font-['Geologica'] text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.1]">
            Top Destinations
          </h1>
          <h6 className="font-['Roboto'] text-gray-600 text-[18px] mt-4 max-w-xl mx-auto">
            content of a page when looking at layout the point <br />
            of using lorem the is Ipsum less
          </h6>
        </div>

        <div className="flex gap-8 justify-center mt-16 flex-wrap">

          {/* New York */}
          <div className="relative">
            <img src={card1} alt="New York" className="rounded-4xl object-cover" />
            <div className="absolute bottom-6 left-6 text-white flex flex-col gap-2">
              <Link
                to="/destination/destinationdetail/New York"
                className="
                  relative inline-block
                  font-['Geologica'] font-bold
                  text-[14px] sm:text-[18px] lg:text-[24px]
                  hover:text-emerald-400
                  transition-colors duration-300
                  after:content-['']
                  after:absolute after:left-0 after:-bottom-1
                  after:w-full after:h-[2px]
                  after:bg-emerald-500
                  after:scale-x-0 after:origin-left
                  after:transition-transform after:duration-300
                  hover:after:scale-x-100
                "
              >
                New York
              </Link>
              <span className="inline-flex w-fit items-center px-4 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
                12 Listing
              </span>
            </div>
          </div>

          {/* London */}
          <div className="relative">
            <img src={card2} alt="London" className="rounded-4xl object-cover" />
            <div className="absolute bottom-6 left-6 text-white flex flex-col gap-2">
              <Link
                to="/destination/destinationdetail/London"
                className="
                  relative inline-block
                  font-['Geologica'] font-bold
                  text-[14px] sm:text-[18px] lg:text-[24px]
                  hover:text-emerald-400
                  transition-colors duration-300
                  after:content-['']
                  after:absolute after:left-0 after:-bottom-1
                  after:w-full after:h-[2px]
                  after:bg-emerald-500
                  after:scale-x-0 after:origin-left
                  after:transition-transform after:duration-300
                  hover:after:scale-x-100
                "
              >
                London
              </Link>
              <span className="inline-flex w-fit items-center px-4 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
                8 Listing
              </span>
            </div>
          </div>

          {/* San Francisco */}
          <div className="relative">
            <img src={card3} alt="San Francisco" className="rounded-4xl object-cover" />
            <div className="absolute bottom-6 left-6 text-white flex flex-col gap-2">
              <Link
                to="/destination/destinationdetail/San Francisco"
                className="
                  relative inline-block
                  font-['Geologica'] font-bold
                  text-[14px] sm:text-[18px] lg:text-[24px]
                  hover:text-emerald-400
                  transition-colors duration-300
                  after:content-['']
                  after:absolute after:left-0 after:-bottom-1
                  after:w-full after:h-[2px]
                  after:bg-emerald-500
                  after:scale-x-0 after:origin-left
                  after:transition-transform after:duration-300
                  hover:after:scale-x-100
                "
              >
                San Francisco
              </Link>
              <span className="inline-flex w-fit items-center px-4 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
                10 Listing
              </span>
            </div>
          </div>

          {/* Paris */}
          <div className="relative">
            <img src={card4} alt="Paris" className="rounded-4xl object-cover" />
            <div className="absolute bottom-6 left-6 text-white flex flex-col gap-2">
              <Link
                to="/destination/destinationdetail/Paris"
                className="
                  relative inline-block
                  font-['Geologica'] font-bold
                  text-[14px] sm:text-[18px] lg:text-[24px]
                  hover:text-emerald-400
                  transition-colors duration-300
                  after:content-['']
                  after:absolute after:left-0 after:-bottom-1
                  after:w-full after:h-[2px]
                  after:bg-emerald-500
                  after:scale-x-0 after:origin-left
                  after:transition-transform after:duration-300
                  hover:after:scale-x-100
                "
              >
                Paris
              </Link>
              <span className="inline-flex w-fit items-center px-4 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">
                6 Listing
              </span>
            </div>
          </div>

        </div>
      </section>

      <div className="relative">
        <img src={why} alt="background" className="w-full h-full" />

        <div className="absolute inset-0 gap-50 flex items-center top-1 justify-center">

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

            <img src={bag} className="w-full rounded-2xl object-cover" />

            <div className="absolute bottom-0 right-0">
              <div className="absolute bottom-15 right-15 translate-x-1/2 translate-y-1/2 w-50 h-50 bg-white rounded-full">
                <div className="w-29 h-29 rounded-full bottom-0 translate-x-10 translate-y-10 right-0 bg-[#1bbc9b] relative">
                  <ArrowUpRight size={50} className="text-white absolute inset-0 m-auto" />
                </div>
              </div>
            </div>
          </div>

          <div className="">
            <p className="font-[Caveat] text-[#1bbc9b] text-[30px]">Why we are</p>
            <p className="font-[Geologica] text-[48px] font-bold">Why Choose Us</p>
            <p className="font-[Roboto] text-gray-500 text-[20px]">
              content of a page when looking at layout the point <br />
              of using lorem the is Ipsum less
            </p>

            <div className="flex flex-col mt-10 gap-10">

              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-[#1bbc9b] flex items-center justify-center shrink-0">
                  <Briefcase size={28} className="text-white" />
                </div>
                <div>
                  <div className="font-[Geologica] text-[24px] font-semibold">
                    Personalized Trips
                  </div>
                  <p className="font-[Roboto] text-gray-500 text-[16px] leading-relaxed mt-2">
                    Content of a page when looking at<br />
                    layout the point of using lorem the<br />
                    is Ipsum less normal
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-xl bg-[#1bbc9b] flex items-center justify-center shrink-0">
                  <Signpost size={28} className="text-white" />
                </div>
                <div>
                  <div className="font-[Geologica] text-[24px] font-semibold">
                    Trusted Travel Guide
                  </div>
                  <p className="font-[Roboto] text-gray-500 text-[16px] leading-relaxed mt-2">
                    Content of a page when looking at<br />
                    layout the point of using lorem the<br />
                    is Ipsum less normal
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  );
}