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
      <section className="py-12 sm:py-20">

        <div className="relative z-10 text-center px-4">
          <h5 className="font-['Caveat'] text-[24px] sm:text-[30px] text-[#1bbc9b] font-semibold mb-4">
            Destinations
          </h5>

          <h1 className="font-['Geologica'] text-[28px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.1]">
            Top Destinations
          </h1>

          <h6 className="font-['Roboto'] text-gray-600 text-sm sm:text-[18px] mt-4 max-w-xl mx-auto">
            content of a page when looking at layout the point <br />
            of using lorem the is Ipsum less
          </h6>
        </div>

        <div className="flex gap-6 sm:gap-8 justify-center mt-10 sm:mt-16 flex-wrap px-4">

          <div className="relative w-full sm:w-[45%] lg:w-auto">
            <img src={card1} alt="New York" className="rounded-4xl object-cover w-full" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white flex flex-col gap-2">
              <Link to="/destination/destinationdetail:New York" className="font-['Geologica'] font-bold text-sm sm:text-[18px] lg:text-[24px] hover:text-emerald-400 transition">
                New York
              </Link>
              <span className="inline-flex w-fit items-center px-3 sm:px-4 py-1 bg-emerald-500 text-white text-xs sm:text-sm font-semibold rounded-full">
                12 Listing
              </span>
            </div>
          </div>

          <div className="relative w-full sm:w-[45%] lg:w-auto">
            <img src={card2} alt="London" className="rounded-4xl object-cover w-full" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white flex flex-col gap-2">
              <Link to="/destination/destinationdetail:London" className="font-['Geologica'] font-bold text-sm sm:text-[18px] lg:text-[24px] hover:text-emerald-400 transition">
                London
              </Link>
              <span className="inline-flex w-fit items-center px-3 sm:px-4 py-1 bg-emerald-500 text-white text-xs sm:text-sm font-semibold rounded-full">
                8 Listing
              </span>
            </div>
          </div>

          <div className="relative w-full sm:w-[45%] lg:w-auto">
            <img src={card3} alt="San Francisco" className="rounded-4xl object-cover w-full" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white flex flex-col gap-2">
              <Link to="/destination/destinationdetail:san-francisco" className="font-['Geologica'] font-bold text-sm sm:text-[18px] lg:text-[24px] hover:text-emerald-400 transition">
                San Francisco
              </Link>
              <span className="inline-flex w-fit items-center px-3 sm:px-4 py-1 bg-emerald-500 text-white text-xs sm:text-sm font-semibold rounded-full">
                10 Listing
              </span>
            </div>
          </div>

          <div className="relative w-full sm:w-[45%] lg:w-auto">
            <img src={card4} alt="Paris" className="rounded-4xl object-cover w-full" />
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white flex flex-col gap-2">
              <Link to="/destination/destinationdetail:Paris" className="font-['Geologica'] font-bold text-sm sm:text-[18px] lg:text-[24px] hover:text-emerald-400 transition">
                Paris
              </Link>
              <span className="inline-flex w-fit items-center px-3 sm:px-4 py-1 bg-emerald-500 text-white text-xs sm:text-sm font-semibold rounded-full">
                6 Listing
              </span>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}   